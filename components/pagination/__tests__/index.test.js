import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import Pagination from '..';
import ConfigProvider from '../../config-provider';
import mountTest from '../../../tests/shared/mountTest';

describe('Pagination', () => {
  mountTest(Pagination);

  it('centers mini pagination items, arrows, and jump controls in cssVar and hash modes', async () => {
    const collectCss = () =>
      Array.from(document.querySelectorAll('style'))
        .map(s => s.innerHTML)
        .join('\n');

    document.head.innerHTML = '';
    const cssVarWrapper = mount({
      render() {
        return (
          <ConfigProvider theme={{ cssVar: true }}>
            <Pagination size="small" total={100} current={5} />
          </ConfigProvider>
        );
      },
    });
    await nextTick();
    const cssVarStyles = collectCss();
    expect(cssVarStyles).toMatch(
      /\.ant-pagination-item\{[^}]*display:inline-flex;align-items:center;justify-content:center;/,
    );
    expect(cssVarStyles).toMatch(
      /\.ant-pagination-prev \.ant-pagination-item-link,[^}]*\.ant-pagination-next \.ant-pagination-item-link\{[^}]*display:inline-flex;align-items:center;justify-content:center;/,
    );
    expect(cssVarStyles).toMatch(
      /\.ant-pagination-mini \.ant-pagination-jump-prev,[^}]*\.ant-pagination-mini \.ant-pagination-jump-next\{min-width:var\(--ant-pagination-item-size-sm\);height:var\(--ant-pagination-item-size-sm\);/,
    );
    expect(cssVarStyles).toContain(
      'line-height:calc(var(--ant-pagination-item-size-sm) - var(--ant-line-width) * 2);',
    );
    cssVarWrapper.unmount();

    document.head.innerHTML = '';
    const hashWrapper = mount({
      render() {
        return (
          <ConfigProvider theme={{ cssVar: false }}>
            <Pagination size="small" total={100} current={5} />
          </ConfigProvider>
        );
      },
    });
    await nextTick();
    const hashStyles = collectCss();
    expect(hashStyles).toMatch(
      /\.ant-pagination-mini \.ant-pagination-item\{min-width:24px;height:24px;margin:0;line-height:22px;}/,
    );
    expect(hashStyles).toMatch(
      /\.ant-pagination-mini \.ant-pagination-jump-prev,[^}]*\.ant-pagination-mini \.ant-pagination-jump-next\{min-width:24px;height:24px;/,
    );
    hashWrapper.unmount();
  });
});
