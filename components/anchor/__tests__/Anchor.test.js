import { mount } from '@vue/test-utils';
import { ref } from 'vue';
import { sleep } from '../../../tests/utils';
import Anchor from '..';

const { Link } = Anchor;

let idCounter = 0;
const getHashUrl = () => `Anchor-API-${idCounter++}`;

describe('Anchor Render', () => {
  it('Anchor render perfectly', async () => {
    const hash = getHashUrl();
    const anchor = ref(null);
    const activeLink = ref(null);
    const wrapper = mount(
      {
        render() {
          return (
            <Anchor
              ref={anchor}
              onChange={current => {
                activeLink.value = current;
              }}
            >
              <Link href={`#${hash}`} title={hash} />
            </Anchor>
          );
        },
      },
      { sync: false },
    );
    await sleep();
    wrapper.find(`a[href="#${hash}`).trigger('click');

    await sleep();
    expect(activeLink.value).not.toBe(hash);
  });
  it('Anchor render perfectly for complete href - click', async () => {
    const currentActiveLink = ref(null);
    const wrapper = mount(
      {
        render() {
          return (
            <Anchor
              ref="anchor"
              onChange={current => {
                currentActiveLink.value = current;
              }}
            >
              <Link href="http://www.example.com/#api" title="API" />
            </Anchor>
          );
        },
      },
      { sync: false },
    );
    await sleep();
    wrapper.find('a[href="http://www.example.com/#api"]').trigger('click');
    expect(currentActiveLink.value).toBe('http://www.example.com/#api');
  });

  it('AnchorLink guards undefined href, prevents default native jump, and uses pushState when replace is false', async () => {
    const pushStateSpy = jest.spyOn(window.history, 'pushState').mockImplementation(() => {});
    const wrapper = mount({
      render() {
        return (
          <Anchor>
            <Link href={undefined} title="NoHref" />
            <Link href="#section-1" title="Section 1" />
          </Anchor>
        );
      },
    });
    await sleep();
    expect(() => wrapper.findAll('a')[0].trigger('click')).not.toThrow();
    const clickEvent = new MouseEvent('click', { bubbles: true, cancelable: true });
    wrapper.find('a[href="#section-1"]').element.dispatchEvent(clickEvent);
    expect(clickEvent.defaultPrevented).toBe(true);
    expect(pushStateSpy).toHaveBeenCalledWith(window.history.state, '', '#section-1');
    pushStateSpy.mockRestore();
  });

  it('AnchorLink skips history update when onClick calls preventDefault', async () => {
    const pushStateSpy = jest.spyOn(window.history, 'pushState').mockImplementation(() => {});
    const wrapper = mount({
      render() {
        return (
          <Anchor onClick={e => e.preventDefault()}>
            <Link href="#section-2" title="Section 2" />
          </Anchor>
        );
      },
    });
    await sleep();
    await wrapper.find('a[href="#section-2"]').trigger('click');
    expect(pushStateSpy).not.toHaveBeenCalled();
    pushStateSpy.mockRestore();
  });

  it('clicking a link with custom getContainer scrolls only the container without scrolling window', async () => {
    const pushStateSpy = jest.spyOn(window.history, 'pushState').mockImplementation(() => {});
    const windowScrollToSpy = jest.spyOn(window, 'scrollTo').mockImplementation(() => {});
    const containerRef = ref(null);
    const wrapper = mount(
      {
        render() {
          return (
            <div ref={containerRef} style={{ height: '200px', overflowY: 'auto' }}>
              <div id="isolated-part-1" style={{ height: '200px' }}>
                Part 1
              </div>
              <div id="isolated-part-2" style={{ height: '200px' }}>
                Part 2
              </div>
              <Anchor
                affix={false}
                getContainer={() => containerRef.value || window}
                items={[
                  { key: 'p1', href: '#isolated-part-1', title: 'Part 1' },
                  { key: 'p2', href: '#isolated-part-2', title: 'Part 2' },
                ]}
              />
            </div>
          );
        },
      },
      { attachTo: document.body },
    );
    await sleep();

    const container = containerRef.value;
    const part2 = document.getElementById('isolated-part-2');
    jest.spyOn(container, 'getBoundingClientRect').mockReturnValue({
      top: 100,
      bottom: 300,
      left: 0,
      right: 300,
      width: 300,
      height: 200,
    });
    jest.spyOn(part2, 'getClientRects').mockReturnValue([{ length: 1 }]);
    jest.spyOn(part2, 'getBoundingClientRect').mockReturnValue({
      top: 300,
      bottom: 500,
      left: 0,
      right: 300,
      width: 300,
      height: 200,
    });

    const clickEvent = new MouseEvent('click', { bubbles: true, cancelable: true });
    wrapper.find('a[href="#isolated-part-2"]').element.dispatchEvent(clickEvent);

    expect(clickEvent.defaultPrevented).toBe(true);
    await sleep(500);
    expect(windowScrollToSpy).not.toHaveBeenCalled();
    expect(container.scrollTop).toBe(200);
    expect(pushStateSpy).toHaveBeenCalledWith(window.history.state, '', '#isolated-part-2');

    wrapper.unmount();
    windowScrollToSpy.mockRestore();
    pushStateSpy.mockRestore();
  });
  /*
    it('Anchor render perfectly for complete href - scroll', done => {
      const wrapper = mount(
        {
          render() {
            return (
              <div>
                <div id="API">Hello</div>
                <Anchor ref="anchor">
                  <Link href="http://www.example.com/#api" title="API" />
                </Anchor>
              </div>
            );
          },
        },
        { sync: false, attachTo: 'body' },
      );
      wrapper.vm.$nextTick(() => {
        wrapper.vm.$refs.anchor.handleScroll();
        expect(wrapper.vm.$refs.anchor.$data.activeLink).toBe('http://www.example.com/#api');
        done();
      });
    });

      it('Anchor render perfectly for complete href - scrollTo', async () => {
        const scrollToSpy = jest.spyOn(window, 'scrollTo');
        const wrapper = mount(
          {
            render() {
              return (
                <div>
                  <div id="API">Hello</div>
                  <Anchor ref="anchor">
                    <Link href="##api" title="API" />
                  </Anchor>
                </div>
              );
            },
          },
          { sync: false, attachTo: 'body' },
        );
        await asyncExpect(() => {
          wrapper.vm.$refs.anchor.handleScrollTo('##api');
          expect(wrapper.vm.$refs.anchor.$data.activeLink).toBe('##api');
          expect(scrollToSpy).not.toHaveBeenCalled();
        });
        await asyncExpect(() => {
          expect(scrollToSpy).toHaveBeenCalled();
        }, 1000);
      });

      it('should remove listener when unmount', async () => {
        const wrapper = mount(
          {
            render() {
              return (
                <Anchor ref="anchor">
                  <Link href="#api" title="API" />
                </Anchor>
              );
            },
          },
          { sync: false, attachTo: 'body' },
        );
        await asyncExpect(() => {
          const removeListenerSpy = jest.spyOn(wrapper.vm.$refs.anchor.scrollEvent, 'remove');
          wrapper.unmount();
          expect(removeListenerSpy).toHaveBeenCalled();
        });
      });

      it('should unregister link when unmount children', async () => {
        const wrapper = mount(
          {
            props: {
              showLink: {
                type: Boolean,
                default: true,
              },
            },
            render() {
              return (
                <Anchor ref="anchor">{this.showLink ? <Link href="#api" title="API" /> : null}</Anchor>
              );
            },
          },
          { sync: false, attachTo: 'body' },
        );
        await asyncExpect(() => {
          expect(wrapper.vm.$refs.anchor.links).toEqual(['#api']);
          wrapper.setProps({ showLink: false });
        });
        await asyncExpect(() => {
          expect(wrapper.vm.$refs.anchor.links).toEqual([]);
        });
      });

      it('should update links when link href update', async () => {
        const wrapper = mount(
          {
            props: ['href'],
            render() {
              return (
                <Anchor ref="anchor">
                  <Link href={this.href} title="API" />
                </Anchor>
              );
            },
          },
          {
            sync: false,
            attachTo: 'body',
            props: {
              href: '#api',
            },
          },
        );
        await asyncExpect(() => {
          expect(wrapper.vm.$refs.anchor.links).toEqual(['#api']);
          wrapper.setProps({ href: '#API_1' });
        });
        await asyncExpect(() => {
          expect(wrapper.vm.$refs.anchor.links).toEqual(['#API_1']);
        });
      });

      it('Anchor onClick event', () => {
        let event;
        let link;
        const handleClick = (...arg) => ([event, link] = arg);

        const href = '#api';
        const title = 'API';

        const anchorRef = Vue.ref(null);

        const wrapper = mount({
          render() {
            return (
              <Anchor ref={anchorRef} onClick={handleClick}>
                <Link href={href} title={title} />
              </Anchor>
            );
          },
        });

        wrapper.find(`a[href="${href}"]`).trigger('click');
        anchorRef.value.handleScroll();
        expect(event).not.toBe(undefined);
        expect(link).toEqual({ href, title });
      }); */
});
