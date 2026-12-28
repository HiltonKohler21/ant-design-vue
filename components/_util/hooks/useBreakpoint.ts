import type { ComputedRef, Ref, WatchStopHandle } from 'vue';
import { onMounted, onUnmounted, shallowRef, unref, watch } from 'vue';
import type { ScreenMap } from '../../_util/responsiveObserve';
import useResponsiveObserve from '../../_util/responsiveObserve';

type BreakpointEnabled = boolean | Ref<boolean> | ComputedRef<boolean> | (() => boolean);

function resolveEnabled(enabled: BreakpointEnabled): boolean {
  if (typeof enabled === 'function') {
    return enabled();
  }
  return unref(enabled);
}

function useBreakpoint(enabled: BreakpointEnabled = true): Ref<ScreenMap> {
  const screens = shallowRef<ScreenMap>({});
  let token: number | null = null;
  let subscribedObserver: ReturnType<typeof useResponsiveObserve>['value'] | null = null;
  let stopWatch: WatchStopHandle | undefined;
  const responsiveObserve = useResponsiveObserve();

  const unsubscribe = () => {
    if (token !== null && subscribedObserver) {
      subscribedObserver.unsubscribe(token);
      token = null;
      subscribedObserver = null;
    }
  };

  onMounted(() => {
    stopWatch = watch(
      [() => resolveEnabled(enabled), responsiveObserve],
      ([isEnabled, observer]) => {
        unsubscribe();
        if (isEnabled) {
          subscribedObserver = observer;
          token = observer.subscribe(supportScreens => {
            screens.value = supportScreens;
          });
        }
      },
      { immediate: true },
    );
  });

  onUnmounted(() => {
    stopWatch?.();
    unsubscribe();
  });

  return screens;
}

export default useBreakpoint;
