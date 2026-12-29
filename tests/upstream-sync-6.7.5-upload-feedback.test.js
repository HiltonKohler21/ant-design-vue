import { mount } from '@vue/test-utils';
import { nextTick, h } from 'vue';
import ConfigProvider from '../components/config-provider';
import Upload from '../components/upload';
import { file2Obj, previewImage } from '../components/upload/utils';
import ActionButton from '../components/_util/ActionButton';
import Modal from '../components/modal';
import ConfirmDialog from '../components/modal/ConfirmDialog';
import Dialog from '../components/vc-dialog';
import Drawer from '../components/drawer';
import VcDrawer from '../components/vc-drawer';
import Dropdown from '../components/dropdown';
import RcDropdown from '../components/vc-dropdown';
import Tooltip from '../components/tooltip';
import VcTooltip from '../components/vc-tooltip';
import Popover from '../components/popover';
import Popconfirm from '../components/popconfirm';
import Collapse from '../components/collapse';
import Tabs from '../components/tabs';
import Splitter from '../components/splitter';
import Tour from '../components/tour';
import Alert from '../components/alert';
import Button from '../components/button';
import Menu from '../components/menu';
import zhCN from '../components/locale/zh_CN';
import enUS from '../components/locale/en_US';

const collectCss = () =>
  Array.from(document.querySelectorAll('style'))
    .map(s => s.innerHTML)
    .join('\n');

describe('Upstream antd@6.7.3-6.7.5 + master + 6.8.0 (upload & feedback)', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    document.head.innerHTML = '';
    jest.restoreAllMocks();
  });

  // ==================== 1. Upload #60034 ====================
  describe('Upload #60034: preserve webkitRelativePath & lastModified on manual directory upload', () => {
    it('file2Obj preserves webkitRelativePath and lastModified', () => {
      const lastModified = 1700000000000;
      const rawFile = new File(['hello'], 'nested.txt', {
        type: 'text/plain',
        lastModified,
      });
      rawFile.uid = 'dir-1';
      Object.defineProperty(rawFile, 'webkitRelativePath', {
        value: 'folder/sub/nested.txt',
        configurable: true,
      });

      const obj = file2Obj(rawFile);
      expect(obj.webkitRelativePath).toBe('folder/sub/nested.txt');
      expect(obj.lastModified).toBe(lastModified);
      expect(obj.originFileObj).toBe(rawFile);
    });

    it('preserves webkitRelativePath and lastModified in onChange when beforeUpload returns false', async () => {
      const onChange = jest.fn();
      const wrapper = mount(Upload, {
        props: {
          directory: true,
          beforeUpload: () => false,
          onChange,
        },
        slots: { default: () => h('button', 'Upload') },
      });

      const lastModified = 1690000123456;
      const dirFile = new File(['content'], 'a.txt', {
        type: 'text/plain',
        lastModified,
      });
      dirFile.uid = 'uid-dir-a';
      Object.defineProperty(dirFile, 'webkitRelativePath', {
        value: 'my-dir/sub/a.txt',
        configurable: true,
      });

      wrapper.vm.onBatchStart([{ file: dirFile, parsedFile: null }]);
      await nextTick();

      expect(onChange).toHaveBeenCalledTimes(1);
      const changeInfo = onChange.mock.calls[0][0];
      expect(changeInfo.file.webkitRelativePath).toBe('my-dir/sub/a.txt');
      expect(changeInfo.file.lastModified).toBe(lastModified);
      expect(changeInfo.fileList[0].webkitRelativePath).toBe('my-dir/sub/a.txt');
      expect(changeInfo.fileList[0].lastModified).toBe(lastModified);
      wrapper.unmount();
    });
  });

  // ==================== 2. Upload #59925 ====================
  describe('Upload #59925: maxCount=1 ignores onChange for replaced earlier files', () => {
    it('fires onChange only for the retained last file when multiple files selected with maxCount=1', async () => {
      const onChange = jest.fn();
      const onUpdateFileList = jest.fn();
      const wrapper = mount(Upload, {
        props: {
          maxCount: 1,
          multiple: true,
          beforeUpload: () => false,
          onChange,
          'onUpdate:fileList': onUpdateFileList,
        },
        slots: { default: () => h('button', 'Upload') },
      });

      const f1 = new File(['1'], 'first.txt', { type: 'text/plain' });
      f1.uid = 'u1';
      const f2 = new File(['2'], 'second.txt', { type: 'text/plain' });
      f2.uid = 'u2';
      const f3 = new File(['3'], 'third.txt', { type: 'text/plain' });
      f3.uid = 'u3';

      wrapper.vm.onBatchStart([
        { file: f1, parsedFile: null },
        { file: f2, parsedFile: null },
        { file: f3, parsedFile: null },
      ]);
      await nextTick();

      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onUpdateFileList).toHaveBeenCalledTimes(1);
      expect(onChange.mock.calls[0][0].file.uid).toBe('u3');
      expect(onChange.mock.calls[0][0].file.name).toBe('third.txt');
      expect(onChange.mock.calls[0][0].fileList).toHaveLength(1);
      expect(onChange.mock.calls[0][0].fileList[0].uid).toBe('u3');

      // Selecting another file replaces u3 and fires onChange once for u4
      const f4 = new File(['4'], 'fourth.txt', { type: 'text/plain' });
      f4.uid = 'u4';
      wrapper.vm.onBatchStart([{ file: f4, parsedFile: f4 }]);
      await nextTick();

      expect(onChange).toHaveBeenCalledTimes(2);
      expect(onChange.mock.calls[1][0].file.uid).toBe('u4');
      expect(onChange.mock.calls[1][0].fileList.map(f => f.uid)).toEqual(['u4']);
      wrapper.unmount();
    });
  });

  // ==================== 3. Upload #60213 ====================
  describe('Upload #60213: handle rejected promises from onRemove cleanly', () => {
    it('does not trigger unhandled rejection or remove file when onRemove rejects', async () => {
      const unhandledSpy = jest.fn();
      process.on('unhandledRejection', unhandledSpy);

      try {
        const onChange = jest.fn();
        const onRemove = jest.fn(() => Promise.reject(new Error('cannot delete')));
        const wrapper = mount(Upload, {
          props: {
            defaultFileList: [{ uid: 'r1', name: 'keep.txt', status: 'done' }],
            onRemove,
            onChange,
          },
          slots: { default: () => h('button', 'Upload') },
        });
        await nextTick();

        await wrapper.find('.anticon-delete').trigger('click');
        await new Promise(resolve => setTimeout(resolve, 30));

        expect(onRemove).toHaveBeenCalledTimes(1);
        expect(onChange).not.toHaveBeenCalled();
        expect(wrapper.findAll('.ant-upload-list-item')).toHaveLength(1);
        expect(unhandledSpy).not.toHaveBeenCalled();
        wrapper.unmount();
      } finally {
        process.off('unhandledRejection', unhandledSpy);
      }
    });
  });

  // ==================== 4. Upload #59969 & #60324 ====================
  describe('Upload #59969 & #60324: previewImage guards !ctx, img.onerror, FileReader errors & cleans up', () => {
    it('resolves empty string and cleans up canvas when getContext("2d") returns null', async () => {
      jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
      const png = new File(['abc'], 'a.png', { type: 'image/png' });

      const result = await previewImage(png);
      expect(result).toBe('');
      expect(document.body.querySelectorAll('canvas')).toHaveLength(0);
    });

    it('handles img.onerror, cleans up canvas, and revokes ObjectURL', async () => {
      const fakeCtx = { drawImage: jest.fn() };
      jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(fakeCtx);
      const origCreateObjectURL = window.URL.createObjectURL;
      const origRevokeObjectURL = window.URL.revokeObjectURL;
      const createSpy = jest.fn(() => 'blob:mock-url');
      const revokeSpy = jest.fn();
      window.URL.createObjectURL = createSpy;
      window.URL.revokeObjectURL = revokeSpy;

      const OrigImage = global.Image;
      let imageCreatedCount = 0;
      global.Image = class MockImage {
        constructor() {
          imageCreatedCount += 1;
        }
        set src(val) {
          this._src = val;
          setTimeout(() => {
            this.onerror?.(new Event('error'));
          }, 0);
        }
        get src() {
          return this._src;
        }
      };

      try {
        const jpg = new File(['bad'], 'corrupt.jpg', { type: 'image/jpeg' });
        const result = await previewImage(jpg);
        expect(result).toBe('');
        expect(imageCreatedCount).toBe(1);
        expect(createSpy).toHaveBeenCalledWith(jpg);
        expect(revokeSpy).toHaveBeenCalledWith('blob:mock-url');
        expect(document.body.querySelectorAll('canvas')).toHaveLength(0);
      } finally {
        global.Image = OrigImage;
        window.URL.createObjectURL = origCreateObjectURL;
        window.URL.revokeObjectURL = origRevokeObjectURL;
      }
    });

    it('cleans up canvas and resolves empty string when URL.createObjectURL throws or FileReader is unavailable', async () => {
      const fakeCtx = { drawImage: jest.fn() };
      jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(fakeCtx);
      const origCreateObjectURL = window.URL.createObjectURL;
      const OrigFileReader = global.FileReader;

      try {
        window.URL.createObjectURL = jest.fn(() => {
          throw new Error('createObjectURL failed');
        });
        const png = new File(['abc'], 'throw.png', { type: 'image/png' });
        expect(await previewImage(png)).toBe('');
        expect(document.body.querySelectorAll('canvas')).toHaveLength(0);

        // SSR / missing FileReader guard for GIF and SVG
        global.FileReader = undefined;
        const gif = new File(['GIF89a'], 'no-reader.gif', { type: 'image/gif' });
        expect(await previewImage(gif)).toBe('');
        const svg = new File(['<svg/>'], 'no-reader.svg', { type: 'image/svg+xml' });
        expect(await previewImage(svg)).toBe('');
        expect(document.body.querySelectorAll('canvas')).toHaveLength(0);
      } finally {
        window.URL.createObjectURL = origCreateObjectURL;
        global.FileReader = OrigFileReader;
      }
    });

    it('handles FileReader error and abort for SVG and GIF without hanging or leaking canvas', async () => {
      const fakeCtx = { drawImage: jest.fn() };
      jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(fakeCtx);
      const OrigFileReader = global.FileReader;

      const makeFailingReader = eventType =>
        class MockFileReader {
          constructor() {
            this.listeners = {};
          }
          addEventListener(type, cb) {
            this.listeners[type] = cb;
          }
          readAsDataURL() {
            setTimeout(() => {
              this.listeners[eventType]?.(new Event(eventType));
            }, 0);
          }
        };

      try {
        global.FileReader = makeFailingReader('error');
        const svg = new File(['<svg/>'], 'broken.svg', { type: 'image/svg+xml' });
        expect(await previewImage(svg)).toBe('');
        expect(document.body.querySelectorAll('canvas')).toHaveLength(0);

        global.FileReader = makeFailingReader('abort');
        const gif = new File(['GIF89a'], 'broken.gif', { type: 'image/gif' });
        expect(await previewImage(gif)).toBe('');
        expect(document.body.querySelectorAll('canvas')).toHaveLength(0);
      } finally {
        global.FileReader = OrigFileReader;
      }
    });
  });

  // ==================== 5. Upload #60430 ====================
  describe('Upload #60430: ignore e.repeat in UploadList ListItem onPreviewKeyDown', () => {
    it('triggers onPreview on initial Enter/Space keydown and ignores repeated keydown events', async () => {
      const onPreview = jest.fn();
      const wrapper = mount(Upload, {
        props: {
          defaultFileList: [{ uid: 'k1', name: 'doc.pdf', status: 'done' }],
          onPreview,
        },
        slots: { default: () => h('button', 'Upload') },
      });
      await nextTick();

      const itemName = wrapper.find('.ant-upload-list-item-name');
      expect(itemName.exists()).toBe(true);

      await itemName.trigger('keydown', { key: 'Enter', repeat: false });
      expect(onPreview).toHaveBeenCalledTimes(1);

      const repeatEnter = new KeyboardEvent('keydown', {
        key: 'Enter',
        repeat: true,
        cancelable: true,
      });
      itemName.element.dispatchEvent(repeatEnter);
      expect(repeatEnter.defaultPrevented).toBe(true);
      expect(onPreview).toHaveBeenCalledTimes(1);

      const repeatSpace = new KeyboardEvent('keydown', {
        key: ' ',
        repeat: true,
        cancelable: true,
      });
      itemName.element.dispatchEvent(repeatSpace);
      expect(repeatSpace.defaultPrevented).toBe(true);
      expect(onPreview).toHaveBeenCalledTimes(1);

      await itemName.trigger('keydown', { key: ' ', repeat: false });
      expect(onPreview).toHaveBeenCalledTimes(2);
      wrapper.unmount();
    });
  });

  // ==================== 6. ActionButton #59730 ====================
  describe('ActionButton #59730: recover after synchronous throw in actionFn', () => {
    it('resets clickedRef on synchronous error so subsequent clicks work (no-arg, close-arg, emitEvent)', async () => {
      // 1) no-arg branch (Modal.confirm onOk: () => ...)
      let attempt1 = 0;
      const close1 = jest.fn();
      const errors1 = [];
      const action1 = jest.fn(() => {
        attempt1 += 1;
        if (attempt1 === 1) throw new Error('sync boom 1');
      });
      const w1 = mount(ActionButton, {
        props: { actionFn: action1, close: close1 },
        slots: { default: () => 'OK' },
        global: { config: { errorHandler: err => errors1.push(err) } },
      });
      await w1.find('button').trigger('click');
      expect(errors1).toHaveLength(1);
      expect(errors1[0].message).toBe('sync boom 1');
      expect(action1).toHaveBeenCalledTimes(1);
      expect(close1).not.toHaveBeenCalled();

      await w1.find('button').trigger('click');
      expect(action1).toHaveBeenCalledTimes(2);
      expect(close1).toHaveBeenCalledTimes(1);
      w1.unmount();

      // 2) emitEvent + quitOnNullishReturnValue branch (Popconfirm)
      let attempt2 = 0;
      const close2 = jest.fn();
      const errors2 = [];
      const action2 = jest.fn(() => {
        attempt2 += 1;
        if (attempt2 === 1) throw new Error('sync boom 2');
      });
      const w2 = mount(ActionButton, {
        props: {
          actionFn: action2,
          close: close2,
          emitEvent: true,
          quitOnNullishReturnValue: true,
        },
        slots: { default: () => 'Confirm' },
        global: { config: { errorHandler: err => errors2.push(err) } },
      });
      await w2.find('button').trigger('click');
      expect(errors2).toHaveLength(1);
      expect(errors2[0].message).toBe('sync boom 2');
      expect(action2).toHaveBeenCalledTimes(1);
      expect(close2).not.toHaveBeenCalled();

      await w2.find('button').trigger('click');
      expect(action2).toHaveBeenCalledTimes(2);
      expect(close2).toHaveBeenCalledTimes(1);
      w2.unmount();

      // 3) close-arg branch (Modal.confirm onOk: close => ...)
      let attempt3 = 0;
      const close3 = jest.fn();
      const errors3 = [];
      const action3 = jest.fn(close => {
        attempt3 += 1;
        if (attempt3 === 1) throw new Error('sync boom 3');
        close();
      });
      const w3 = mount(ActionButton, {
        props: { actionFn: action3, close: close3 },
        slots: { default: () => 'OK' },
        global: { config: { errorHandler: err => errors3.push(err) } },
      });
      await w3.find('button').trigger('click');
      expect(errors3).toHaveLength(1);
      expect(errors3[0].message).toBe('sync boom 3');
      expect(action3).toHaveBeenCalledTimes(1);
      expect(close3).not.toHaveBeenCalled();

      await w3.find('button').trigger('click');
      expect(action3).toHaveBeenCalledTimes(2);
      expect(close3).toHaveBeenCalledTimes(1);
      w3.unmount();
    });
  });

  // ==================== 7. Tour #60026 & #59973 ====================
  describe('Tour #60026 & #59973: valid placement CSS selectors & closeIcon={0}', () => {
    it('generates valid .ant-tour-placement-left selectors without top-level &', async () => {
      const wrapper = mount(Tour, {
        props: {
          open: true,
          steps: [{ title: 'Step 1' }],
        },
        attachTo: document.body,
      });
      await new Promise(r => setTimeout(r, 40));
      const css = collectCss();
      expect(css).toContain('-placement-left');
      expect(css).not.toContain('&-placement-left');
      expect(css).not.toContain('&-placement-right');
      wrapper.unmount();
    });

    it('preserves numeric 0 for closeIcon and lets step closeIcon={0} override root closeIcon={false} / closable={false}', async () => {
      // Root closeIcon={false}, Step 1 closeIcon={0}, Step 2 inherits root closeIcon={false}
      const w1 = mount(Tour, {
        props: {
          open: true,
          closeIcon: false,
          current: 0,
          steps: [{ title: 'Step 1', closeIcon: 0 }, { title: 'Step 2' }],
        },
        attachTo: document.body,
      });
      await new Promise(r => setTimeout(r, 40));
      const closeBtn1 = document.body.querySelector('.ant-tour-close');
      expect(closeBtn1).not.toBeNull();
      expect(closeBtn1.textContent).toBe('0');

      await w1.setProps({ current: 1 });
      await new Promise(r => setTimeout(r, 40));
      expect(document.body.querySelector('.ant-tour-close')).toBeNull();
      w1.unmount();
      document.body.innerHTML = '';

      // Root closable={false}, Step 1 closeIcon={0}
      const w2 = mount(Tour, {
        props: {
          open: true,
          closable: false,
          current: 0,
          steps: [{ title: 'Step 1', closeIcon: 0 }, { title: 'Step 2' }],
        },
        attachTo: document.body,
      });
      await new Promise(r => setTimeout(r, 40));
      const closeBtn2 = document.body.querySelector('.ant-tour-close');
      expect(closeBtn2).not.toBeNull();
      expect(closeBtn2.textContent).toBe('0');

      await w2.setProps({ current: 1 });
      await new Promise(r => setTimeout(r, 40));
      expect(document.body.querySelector('.ant-tour-close')).toBeNull();
      w2.unmount();
      document.body.innerHTML = '';

      // Root closable={{ closeIcon: 0 }}
      const w3 = mount(Tour, {
        props: {
          open: true,
          closable: { closeIcon: 0 },
          steps: [{ title: 'Step 1' }],
        },
        attachTo: document.body,
      });
      await new Promise(r => setTimeout(r, 40));
      const closeBtn3 = document.body.querySelector('.ant-tour-close');
      expect(closeBtn3).not.toBeNull();
      expect(closeBtn3.textContent).toBe('0');
      w3.unmount();
    });
  });

  // ==================== 8. Popconfirm #59133 ====================
  describe('Popconfirm #59133: render icon={0} without -message-no-icon', () => {
    it('renders icon={0} inside message-icon span and omits message-no-icon', () => {
      const PurePanel = Popconfirm._InternalPanelDoNotUseOrYouWillBeFired;
      const wrapper = mount(PurePanel, {
        props: {
          title: 'Delete?',
          icon: 0,
        },
      });
      expect(wrapper.find('.ant-popconfirm-message-no-icon').exists()).toBe(false);
      const iconSpan = wrapper.find('.ant-popconfirm-message-icon');
      expect(iconSpan.exists()).toBe(true);
      expect(iconSpan.text()).toBe('0');
      wrapper.unmount();

      const nullWrapper = mount(PurePanel, {
        props: { title: 'Delete?', icon: null },
      });
      expect(nullWrapper.find('.ant-popconfirm-message-no-icon').exists()).toBe(true);
      expect(nullWrapper.find('.ant-popconfirm-message-icon').exists()).toBe(false);
      nullWrapper.unmount();
    });
  });

  // ==================== 9. Alert #60104 & Collapse #59132 ====================
  describe('Alert #60104 & Collapse #59132: localized accessible names', () => {
    it('Alert default close button uses localized global.close aria-label and respects overrides', () => {
      const enWrapper = mount(ConfigProvider, {
        props: { locale: enUS },
        slots: { default: () => h(Alert, { title: 'Info', closable: true }) },
      });
      expect(enWrapper.find('.ant-alert-close-icon').attributes('aria-label')).toBe('Close');
      enWrapper.unmount();

      const zhWrapper = mount(ConfigProvider, {
        props: { locale: zhCN },
        slots: { default: () => h(Alert, { title: '信息', closable: true }) },
      });
      expect(zhWrapper.find('.ant-alert-close-icon').attributes('aria-label')).toBe('关闭');
      zhWrapper.unmount();

      // Explicit aria-label override is preserved
      const customAria = mount(Alert, {
        props: { title: 'Info', closable: { 'aria-label': 'Dismiss' } },
      });
      expect(customAria.find('.ant-alert-close-icon').attributes('aria-label')).toBe('Dismiss');
      customAria.unmount();

      // closeText does not inject default close aria-label
      const textClose = mount(Alert, {
        props: { title: 'Info', closeText: 'Dismiss Now' },
      });
      expect(textClose.find('.ant-alert-close-icon').attributes('aria-label')).toBeUndefined();
      textClose.unmount();
    });

    it('Collapse interactive expand icon uses localized Text.expand / Text.collapse aria-label', async () => {
      const enWrapper = mount(ConfigProvider, {
        props: { locale: enUS },
        slots: {
          default: () =>
            h(
              Collapse,
              { collapsible: 'icon', defaultActiveKey: ['1'] },
              {
                default: () => [
                  h(Collapse.Panel, { key: '1', header: 'Open Panel' }, () => 'Body 1'),
                  h(Collapse.Panel, { key: '2', header: 'Closed Panel' }, () => 'Body 2'),
                ],
              },
            ),
        },
      });
      const enArrows = enWrapper.findAll('.ant-collapse-arrow');
      expect(enArrows[0].attributes('aria-label')).toBe('Collapse');
      expect(enArrows[1].attributes('aria-label')).toBe('Expand');
      enWrapper.unmount();

      const zhWrapper = mount(ConfigProvider, {
        props: { locale: zhCN },
        slots: {
          default: () =>
            h(
              Collapse,
              { collapsible: 'header', defaultActiveKey: ['1'] },
              {
                default: () => [
                  h(Collapse.Panel, { key: '1', header: '已展开' }, () => '内容 1'),
                  h(Collapse.Panel, { key: '2', header: '已收起' }, () => '内容 2'),
                ],
              },
            ),
        },
      });
      const zhArrows = zhWrapper.findAll('.ant-collapse-arrow');
      expect(zhArrows[0].attributes('aria-label')).toBe('收起');
      expect(zhArrows[1].attributes('aria-label')).toBe('展开');
      zhWrapper.unmount();

      // Default (non-interactive icon) sets aria-hidden="true"
      const defaultWrapper = mount(Collapse, {
        slots: {
          default: () => [h(Collapse.Panel, { key: '1', header: 'H1' }, () => 'Body 1')],
        },
      });
      expect(defaultWrapper.find('.ant-collapse-arrow').attributes('aria-hidden')).toBe('true');
      defaultWrapper.unmount();
    });
  });

  // ==================== 10. Tabs #60412 ====================
  describe('Tabs #60412: genRtlStyle vertical margin, :last-of-type & nav-add gutter', () => {
    it('scopes horizontal RTL margin to -top/-bottom, fixes :last-of-type, and uses logical nav-add gutter', async () => {
      const wrapper = mount(ConfigProvider, {
        props: { direction: 'rtl' },
        slots: {
          default: () =>
            h(Tabs, {
              type: 'editable-card',
              tabPosition: 'left',
              items: [
                { key: '1', label: 'Tab 1', children: 'C1' },
                { key: '2', label: 'Tab 2', children: 'C2' },
              ],
            }),
        },
      });
      await nextTick();
      const css = collectCss();

      // Mis-nested `.ant-tabs-tab .ant-tabs-tab:last-of-type` must not exist
      expect(css).not.toMatch(/\.ant-tabs-tab\s+\.ant-tabs-tab:last-of-type/);
      // Properly scoped :last-of-type on top/bottom RTL tabs
      expect(css).toMatch(/\.ant-tabs-rtl\.ant-tabs-top[^{]*\.ant-tabs-tab:last-of-type/);
      // Nav-add uses logical margin-inline-start for RTL gutter support
      expect(css).toMatch(/\.ant-tabs-nav-add\{[^}]*margin-inline-start:/);
      wrapper.unmount();
    });
  });

  // ==================== 11. FEATURE #59950-#59959 ConfigProvider destroyOnHidden ====================
  describe('FEATURE #59950-#59959: ConfigProvider global destroyOnHidden across 9 components', () => {
    it('#59950 Modal inherits ConfigProvider.modal.destroyOnHidden with proper priority', () => {
      const wCtx = mount(ConfigProvider, {
        props: { modal: { destroyOnHidden: true } },
        slots: { default: () => h(Modal, { open: true }, () => 'body') },
      });
      expect(wCtx.findComponent(Dialog).props('destroyOnClose')).toBe(true);
      wCtx.unmount();

      const wLegacyOverride = mount(ConfigProvider, {
        props: { modal: { destroyOnHidden: true } },
        slots: {
          default: () => h(Modal, { open: true, destroyOnClose: false }, () => 'body'),
        },
      });
      expect(wLegacyOverride.findComponent(Dialog).props('destroyOnClose')).toBe(false);
      wLegacyOverride.unmount();

      const wPropOverride = mount(ConfigProvider, {
        props: { modal: { destroyOnHidden: true } },
        slots: {
          default: () =>
            h(Modal, { open: true, destroyOnClose: true, destroyOnHidden: false }, () => 'body'),
        },
      });
      expect(wPropOverride.findComponent(Dialog).props('destroyOnClose')).toBe(false);
      wPropOverride.unmount();
    });

    it('#59951 Drawer inherits ConfigProvider.drawer.destroyOnHidden and destroys content on close', async () => {
      const wrapper = mount({
        data() {
          return { open: true };
        },
        render() {
          return (
            <ConfigProvider drawer={{ destroyOnHidden: true }}>
              <Drawer open={this.open} getContainer={false}>
                <span class="drawer-secret">Drawer Content</span>
              </Drawer>
            </ConfigProvider>
          );
        },
      });
      await nextTick();
      expect(wrapper.find('.drawer-secret').exists()).toBe(true);

      await wrapper.setData({ open: false });
      await nextTick();
      const innerVcDrawer = wrapper.findComponent(VcDrawer);
      expect(innerVcDrawer.exists()).toBe(true);
      const afterCb = innerVcDrawer.props('afterVisibleChange');
      expect(typeof afterCb).toBe('function');
      afterCb(false);
      await nextTick();
      expect(wrapper.find('.drawer-secret').exists()).toBe(false);
      wrapper.unmount();

      // Priority: explicit destroyOnHidden={false} overrides ConfigProvider.drawer.destroyOnHidden={true}
      const wOverride = mount({
        data() {
          return { open: true };
        },
        render() {
          return (
            <ConfigProvider drawer={{ destroyOnHidden: true }}>
              <Drawer open={this.open} destroyOnHidden={false} getContainer={false}>
                <span class="drawer-kept">Kept</span>
              </Drawer>
            </ConfigProvider>
          );
        },
      });
      await nextTick();
      await wOverride.setData({ open: false });
      await nextTick();
      const innerVcDrawer2 = wOverride.findComponent(VcDrawer);
      expect(innerVcDrawer2.exists()).toBe(true);
      innerVcDrawer2.props('afterVisibleChange')(false);
      await nextTick();
      expect(wOverride.find('.drawer-kept').exists()).toBe(true);
      wOverride.unmount();

      // Priority: legacy destroyOnClose={false} overrides ConfigProvider.drawer.destroyOnHidden={true}
      const wLegacy = mount({
        data() {
          return { open: true };
        },
        render() {
          return (
            <ConfigProvider drawer={{ destroyOnHidden: true }}>
              <Drawer open={this.open} destroyOnClose={false} getContainer={false}>
                <span class="drawer-legacy-kept">Legacy Kept</span>
              </Drawer>
            </ConfigProvider>
          );
        },
      });
      await nextTick();
      await wLegacy.setData({ open: false });
      await nextTick();
      const innerVcDrawer3 = wLegacy.findComponent(VcDrawer);
      expect(innerVcDrawer3.exists()).toBe(true);
      innerVcDrawer3.props('afterVisibleChange')(false);
      await nextTick();
      expect(wLegacy.find('.drawer-legacy-kept').exists()).toBe(true);
      wLegacy.unmount();
    });

    it('#59952 Dropdown inherits ConfigProvider.dropdown.destroyOnHidden with proper priority', () => {
      const wCtx = mount(ConfigProvider, {
        props: { dropdown: { destroyOnHidden: true } },
        slots: {
          default: () =>
            h(
              Dropdown,
              { open: true },
              { default: () => h(Button, null, () => 'btn'), overlay: () => h(Menu) },
            ),
        },
      });
      expect(wCtx.findComponent(RcDropdown).props('destroyPopupOnHide')).toBe(true);
      wCtx.unmount();

      const wLegacy = mount(ConfigProvider, {
        props: { dropdown: { destroyOnHidden: true } },
        slots: {
          default: () =>
            h(
              Dropdown,
              { open: true, destroyPopupOnHide: false },
              { default: () => h(Button, null, () => 'btn'), overlay: () => h(Menu) },
            ),
        },
      });
      expect(wLegacy.findComponent(RcDropdown).props('destroyPopupOnHide')).toBe(false);
      wLegacy.unmount();

      const wExplicit = mount(ConfigProvider, {
        props: { dropdown: { destroyOnHidden: true } },
        slots: {
          default: () =>
            h(
              Dropdown,
              { open: true, destroyPopupOnHide: true, destroyOnHidden: false },
              { default: () => h(Button, null, () => 'btn'), overlay: () => h(Menu) },
            ),
        },
      });
      expect(wExplicit.findComponent(RcDropdown).props('destroyPopupOnHide')).toBe(false);
      wExplicit.unmount();
    });

    it('#59953 Tooltip inherits ConfigProvider.tooltip.destroyOnHidden without leaking into Popover/Popconfirm', () => {
      const wCtx = mount(ConfigProvider, {
        props: { tooltip: { destroyOnHidden: true } },
        slots: {
          default: () => h(Tooltip, { open: true, title: 'tip' }, () => h(Button, null, () => 't')),
        },
      });
      expect(wCtx.findComponent(VcTooltip).props('destroyTooltipOnHide')).toBe(true);
      wCtx.unmount();

      const wOverride = mount(ConfigProvider, {
        props: { tooltip: { destroyOnHidden: true } },
        slots: {
          default: () =>
            h(Tooltip, { open: true, title: 'tip', destroyTooltipOnHide: false }, () =>
              h(Button, null, () => 't'),
            ),
        },
      });
      expect(wOverride.findComponent(VcTooltip).props('destroyTooltipOnHide')).toBe(false);
      wOverride.unmount();

      // Must NOT leak into Popover
      const wNoLeak = mount(ConfigProvider, {
        props: { tooltip: { destroyOnHidden: true } },
        slots: {
          default: () =>
            h(Popover, { open: true, content: 'pop' }, () => h(Button, null, () => 'p')),
        },
      });
      expect(wNoLeak.findComponent(VcTooltip).props('destroyTooltipOnHide')).toBe(false);
      wNoLeak.unmount();
    });

    it('#59954 Popover inherits ConfigProvider.popover.destroyOnHidden without leaking into Popconfirm', () => {
      const wCtx = mount(ConfigProvider, {
        props: { popover: { destroyOnHidden: true } },
        slots: {
          default: () =>
            h(Popover, { open: true, content: 'pop' }, () => h(Button, null, () => 'p')),
        },
      });
      expect(wCtx.findComponent(VcTooltip).props('destroyTooltipOnHide')).toBe(true);
      wCtx.unmount();

      const wOverride = mount(ConfigProvider, {
        props: { popover: { destroyOnHidden: true } },
        slots: {
          default: () =>
            h(Popover, { open: true, content: 'pop', destroyOnHidden: false }, () =>
              h(Button, null, () => 'p'),
            ),
        },
      });
      expect(wOverride.findComponent(VcTooltip).props('destroyTooltipOnHide')).toBe(false);
      wOverride.unmount();

      // Must NOT leak into Popconfirm
      const wNoLeak = mount(ConfigProvider, {
        props: { popover: { destroyOnHidden: true } },
        slots: {
          default: () =>
            h(Popconfirm, { open: true, title: 'sure?' }, () => h(Button, null, () => 'c')),
        },
      });
      expect(wNoLeak.findComponent(VcTooltip).props('destroyTooltipOnHide')).toBe(false);
      wNoLeak.unmount();
    });

    it('#59955 Popconfirm inherits ConfigProvider.popconfirm.destroyOnHidden with proper priority', () => {
      const wCtx = mount(ConfigProvider, {
        props: { popconfirm: { destroyOnHidden: true } },
        slots: {
          default: () =>
            h(Popconfirm, { open: true, title: 'sure?' }, () => h(Button, null, () => 'c')),
        },
      });
      expect(wCtx.findComponent(VcTooltip).props('destroyTooltipOnHide')).toBe(true);
      wCtx.unmount();

      const wLegacy = mount(ConfigProvider, {
        props: { popconfirm: { destroyOnHidden: true } },
        slots: {
          default: () =>
            h(Popconfirm, { open: true, title: 'sure?', destroyTooltipOnHide: false }, () =>
              h(Button, null, () => 'c'),
            ),
        },
      });
      expect(wLegacy.findComponent(VcTooltip).props('destroyTooltipOnHide')).toBe(false);
      wLegacy.unmount();

      const wExplicit = mount(ConfigProvider, {
        props: { popconfirm: { destroyOnHidden: true } },
        slots: {
          default: () =>
            h(
              Popconfirm,
              {
                open: true,
                title: 'sure?',
                destroyTooltipOnHide: true,
                destroyOnHidden: false,
              },
              () => h(Button, null, () => 'c'),
            ),
        },
      });
      expect(wExplicit.findComponent(VcTooltip).props('destroyTooltipOnHide')).toBe(false);
      wExplicit.unmount();
    });

    it('#59957 Tabs inherits ConfigProvider.tabs.destroyOnHidden with proper priority', async () => {
      const wCtx = mount({
        data() {
          return { activeKey: '1' };
        },
        render() {
          return (
            <ConfigProvider tabs={{ destroyOnHidden: true }}>
              <Tabs
                activeKey={this.activeKey}
                items={[
                  { key: '1', label: 'T1', children: <span class="tab-c1">C1</span> },
                  { key: '2', label: 'T2', children: <span class="tab-c2">C2</span> },
                ]}
              />
            </ConfigProvider>
          );
        },
      });
      expect(wCtx.find('.tab-c1').exists()).toBe(true);
      await wCtx.setData({ activeKey: '2' });
      await nextTick();
      expect(wCtx.find('.tab-c1').exists()).toBe(false);
      expect(wCtx.find('.tab-c2').exists()).toBe(true);
      wCtx.unmount();

      // Priority: Tabs destroyOnHidden={false} overrides ConfigProvider.tabs.destroyOnHidden={true}
      const wOverride = mount({
        data() {
          return { activeKey: '1' };
        },
        render() {
          return (
            <ConfigProvider tabs={{ destroyOnHidden: true }}>
              <Tabs activeKey={this.activeKey} destroyOnHidden={false}>
                <Tabs.TabPane key="1" tab="T1">
                  <span class="tab-kept">Kept</span>
                </Tabs.TabPane>
                <Tabs.TabPane key="2" tab="T2">
                  <span>Second</span>
                </Tabs.TabPane>
              </Tabs>
            </ConfigProvider>
          );
        },
      });
      expect(wOverride.find('.tab-kept').exists()).toBe(true);
      await wOverride.setData({ activeKey: '2' });
      await nextTick();
      expect(wOverride.find('.tab-kept').exists()).toBe(true);
      wOverride.unmount();
    });

    it('#59958 Collapse inherits ConfigProvider.collapse.destroyOnHidden with proper priority', async () => {
      const wCtx = mount(
        {
          data() {
            return { activeKey: ['1'] };
          },
          render() {
            return (
              <ConfigProvider collapse={{ destroyOnHidden: true }}>
                <Collapse activeKey={this.activeKey}>
                  <Collapse.Panel key="1" header="P1">
                    <span class="collapse-body-1">Body 1</span>
                  </Collapse.Panel>
                </Collapse>
              </ConfigProvider>
            );
          },
        },
        { global: { stubs: { transition: true } } },
      );
      expect(wCtx.findComponent(Collapse.Panel).props('destroyInactivePanel')).toBe(true);
      expect(wCtx.find('.collapse-body-1').exists()).toBe(true);
      await wCtx.setData({ activeKey: [] });
      await nextTick();
      expect(wCtx.find('.collapse-body-1').exists()).toBe(false);
      wCtx.unmount();

      // Legacy destroyInactivePanel={false} overrides ConfigProvider.collapse.destroyOnHidden={true}
      const wLegacy = mount(
        {
          data() {
            return { activeKey: ['1'] };
          },
          render() {
            return (
              <ConfigProvider collapse={{ destroyOnHidden: true }}>
                <Collapse activeKey={this.activeKey} destroyInactivePanel={false}>
                  <Collapse.Panel key="1" header="P1">
                    <span class="collapse-kept">Kept</span>
                  </Collapse.Panel>
                </Collapse>
              </ConfigProvider>
            );
          },
        },
        { global: { stubs: { transition: true } } },
      );
      expect(wLegacy.findComponent(Collapse.Panel).props('destroyInactivePanel')).toBe(false);
      expect(wLegacy.find('.collapse-kept').exists()).toBe(true);
      await wLegacy.setData({ activeKey: [] });
      await nextTick();
      expect(wLegacy.find('.collapse-kept').exists()).toBe(true);
      wLegacy.unmount();

      // Explicit destroyOnHidden={false} overrides legacy destroyInactivePanel={true} & ConfigProvider
      const wExplicit = mount(
        {
          data() {
            return { activeKey: ['1'] };
          },
          render() {
            return (
              <ConfigProvider collapse={{ destroyOnHidden: true }}>
                <Collapse
                  activeKey={this.activeKey}
                  destroyInactivePanel={true}
                  destroyOnHidden={false}
                >
                  <Collapse.Panel key="1" header="P1">
                    <span class="collapse-explicit-kept">Kept</span>
                  </Collapse.Panel>
                </Collapse>
              </ConfigProvider>
            );
          },
        },
        { global: { stubs: { transition: true } } },
      );
      expect(wExplicit.findComponent(Collapse.Panel).props('destroyInactivePanel')).toBe(false);
      await wExplicit.setData({ activeKey: [] });
      await nextTick();
      expect(wExplicit.find('.collapse-explicit-kept').exists()).toBe(true);
      wExplicit.unmount();
    });

    it('#59959 Splitter inherits ConfigProvider.splitter.destroyOnHidden with proper priority', () => {
      const wCtx = mount(ConfigProvider, {
        props: { splitter: { destroyOnHidden: true } },
        slots: {
          default: () =>
            h(Splitter, null, {
              default: () => [
                h(Splitter.Panel, { size: 0 }, () => h('span', { class: 'sp-hidden' }, 'Hidden')),
                h(Splitter.Panel, null, () => h('span', { class: 'sp-visible' }, 'Visible')),
              ],
            }),
        },
      });
      expect(wCtx.find('.sp-hidden').exists()).toBe(false);
      expect(wCtx.find('.sp-visible').exists()).toBe(true);
      wCtx.unmount();

      // Explicit Splitter destroyOnHidden={false} overrides ConfigProvider
      const wSplitterOverride = mount(ConfigProvider, {
        props: { splitter: { destroyOnHidden: true } },
        slots: {
          default: () =>
            h(
              Splitter,
              { destroyOnHidden: false },
              {
                default: () => [
                  h(Splitter.Panel, { size: 0 }, () => h('span', { class: 'sp-kept' }, 'Kept')),
                  h(Splitter.Panel, null, () => 'Visible'),
                ],
              },
            ),
        },
      });
      expect(wSplitterOverride.find('.sp-kept').exists()).toBe(true);
      wSplitterOverride.unmount();

      // Panel-level destroyOnHidden={false} overrides ConfigProvider
      const wPanelOverride = mount(ConfigProvider, {
        props: { splitter: { destroyOnHidden: true } },
        slots: {
          default: () =>
            h(Splitter, null, {
              default: () => [
                h(Splitter.Panel, { size: 0, destroyOnHidden: false }, () =>
                  h('span', { class: 'sp-panel-kept' }, 'Panel Kept'),
                ),
                h(Splitter.Panel, null, () => 'Visible'),
              ],
            }),
        },
      });
      expect(wPanelOverride.find('.sp-panel-kept').exists()).toBe(true);
      wPanelOverride.unmount();
    });

    it('isolates ColorPicker internal Popover via data-color-picker-inject="" from ConfigProvider.popover', () => {
      const wrapper = mount(ConfigProvider, {
        props: {
          popover: {
            className: 'ctx-popover-cls',
            style: { zIndex: 9999 },
            mouseEnterDelay: 0.9,
            destroyOnHidden: true,
          },
        },
        slots: {
          default: () =>
            h(
              Popover,
              {
                open: true,
                content: 'color-panel',
                'data-color-picker-inject': '',
              },
              () => h(Button, null, () => 'pick'),
            ),
        },
      });
      const vcTooltip = wrapper.findComponent(VcTooltip);
      expect(vcTooltip.props('destroyTooltipOnHide')).toBe(false);
      expect(vcTooltip.props('mouseEnterDelay')).toBe(0.1);
      expect(vcTooltip.props('overlayClassName')).not.toContain('ctx-popover-cls');
      expect(vcTooltip.props('overlayStyle')?.zIndex).toBeUndefined();
      wrapper.unmount();
    });

    it('normalizes semantic info.props.destroyOnHidden to boolean false for Modal, Popover, and Popconfirm', () => {
      let modalDestroyFlag;
      const wModal = mount(Modal, {
        props: {
          open: true,
          classNames: ({ props }) => {
            modalDestroyFlag = props.destroyOnHidden;
            return { root: 'm-sem' };
          },
        },
        slots: { default: () => 'body' },
      });
      expect(modalDestroyFlag).toBe(false);
      wModal.unmount();

      let popoverDestroyFlag;
      const wPopover = mount(Popover, {
        props: {
          open: true,
          content: 'pop',
          classNames: ({ props }) => {
            popoverDestroyFlag = props.destroyOnHidden;
            return { root: 'p-sem' };
          },
        },
        slots: { default: () => h(Button, null, () => 'p') },
      });
      expect(popoverDestroyFlag).toBe(false);
      wPopover.unmount();

      let popconfirmDestroyFlag;
      const wPopconfirm = mount(Popconfirm, {
        props: {
          open: true,
          title: 'sure?',
          classNames: ({ props }) => {
            popconfirmDestroyFlag = props.destroyOnHidden;
            return { root: 'pc-sem' };
          },
        },
        slots: { default: () => h(Button, null, () => 'c') },
      });
      expect(popconfirmDestroyFlag).toBe(false);
      wPopconfirm.unmount();
    });

    it('ConfirmDialog forwards destroyOnHidden & destroyOnClose to Dialog and respects ConfigProvider.modal', () => {
      const wCtx = mount(ConfigProvider, {
        props: { modal: { destroyOnHidden: true } },
        slots: {
          default: () =>
            h(ConfirmDialog, {
              open: true,
              rootPrefixCls: 'ant',
              title: 'Confirm',
            }),
        },
      });
      expect(wCtx.findComponent(Dialog).props('destroyOnClose')).toBe(true);
      wCtx.unmount();

      const wOverride = mount(ConfigProvider, {
        props: { modal: { destroyOnHidden: true } },
        slots: {
          default: () =>
            h(ConfirmDialog, {
              open: true,
              rootPrefixCls: 'ant',
              title: 'Confirm',
              destroyOnClose: true,
              destroyOnHidden: false,
            }),
        },
      });
      expect(wOverride.findComponent(Dialog).props('destroyOnClose')).toBe(false);
      wOverride.unmount();

      const wExplicit = mount(ConfirmDialog, {
        props: {
          open: true,
          rootPrefixCls: 'ant',
          title: 'Confirm',
          destroyOnHidden: true,
        },
      });
      expect(wExplicit.findComponent(Dialog).props('destroyOnClose')).toBe(true);
      wExplicit.unmount();
    });
  });
});
