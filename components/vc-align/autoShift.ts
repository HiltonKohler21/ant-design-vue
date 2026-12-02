import type { AlignResult, AlignType } from './interface';

interface RectLike {
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
}

const OVERFLOW_CLIP_REGEX = /(auto|scroll|overlay|hidden|clip)/;
const ARROW_MIN_MARGIN = 18;
const ARROW_STYLE_KEYS_MAP = new WeakMap<HTMLElement, Set<'left' | 'right' | 'top' | 'bottom'>>();

function convertOffsetValue(val: number | string | undefined, size: number): number {
  if (typeof val === 'number') {
    return Number.isFinite(val) ? val : 0;
  }
  if (typeof val === 'string') {
    if (val.endsWith('%')) {
      const parsed = parseFloat(val.slice(0, -1));
      return Number.isFinite(parsed) ? (parsed / 100) * size : 0;
    }
    const parsed = parseFloat(val);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
}

function normalizeOffset(
  offset: (number | string)[] | undefined,
  size: { width: number; height: number },
): [number, number] {
  return [
    convertOffsetValue(offset?.[0], size.width),
    convertOffsetValue(offset?.[1], size.height),
  ];
}

function getAnchorOffset(
  rect: { left: number; top: number; width: number; height: number },
  point: string,
) {
  const v = point.charAt(0);
  const h = point.charAt(1);
  let left = rect.left;
  let top = rect.top;
  if (v === 'c') {
    top += rect.height / 2;
  } else if (v === 'b') {
    top += rect.height;
  }
  if (h === 'c') {
    left += rect.width / 2;
  } else if (h === 'r') {
    left += rect.width;
  }
  return { left, top };
}

function computeAlignedPos(
  sourceSize: { width: number; height: number },
  targetRect: { left: number; top: number; width: number; height: number },
  points: string[],
  offset: [number, number],
  targetOffset: [number, number],
) {
  const targetAnchor = getAnchorOffset(targetRect, points[1]);
  const sourceAnchor = getAnchorOffset(
    { left: 0, top: 0, width: sourceSize.width, height: sourceSize.height },
    points[0],
  );
  return {
    left: targetAnchor.left - sourceAnchor.left + offset[0] - targetOffset[0],
    top: targetAnchor.top - sourceAnchor.top + offset[1] - targetOffset[1],
  };
}

function flipAxisPoints(points: string[], regex: RegExp, map: Record<string, string>): string[] {
  return points.map(p => p.replace(regex, ch => map[ch] || ch));
}

function intersectElementAncestors(
  startEl: HTMLElement | null,
  body: HTMLElement | null,
  docEl: HTMLElement | null,
  win: Window,
  bounds: { left: number; top: number; right: number; bottom: number },
  visited: Set<HTMLElement>,
  ignoreImplicitScrollPair = false,
) {
  let cur = startEl?.parentElement || null;
  while (cur && cur !== body && cur !== docEl) {
    if (!visited.has(cur) && cur.nodeType === 1) {
      visited.add(cur);
      let overflowX = cur.style?.overflowX || cur.style?.overflow || '';
      let overflowY = cur.style?.overflowY || cur.style?.overflow || '';
      try {
        const style = win.getComputedStyle(cur);
        overflowX = style.overflowX || style.overflow;
        overflowY = style.overflowY || style.overflow;
      } catch {
        // Ignore jsdom / nwsapi getComputedStyle errors on detached nodes or unsupported selectors
      }
      let clipX = OVERFLOW_CLIP_REGEX.test(overflowX);
      let clipY = OVERFLOW_CLIP_REGEX.test(overflowY);
      if (ignoreImplicitScrollPair) {
        // CSS coerces `overflow-y: visible` to `auto` whenever `overflow-x` is `hidden`/`clip`
        // (and vice versa). Do not treat a non-scrolling element as clipping on that derived axis.
        if (
          clipY &&
          overflowY === 'auto' &&
          (overflowX === 'hidden' || overflowX === 'clip') &&
          cur.scrollHeight <= cur.clientHeight + 1
        ) {
          clipY = false;
        }
        if (
          clipX &&
          overflowX === 'auto' &&
          (overflowY === 'hidden' || overflowY === 'clip') &&
          cur.scrollWidth <= cur.clientWidth + 1
        ) {
          clipX = false;
        }
      }
      if (clipX || clipY) {
        const rect = cur.getBoundingClientRect();
        const innerWidth = cur.clientWidth > 0 ? cur.clientWidth : rect.width;
        const innerHeight = cur.clientHeight > 0 ? cur.clientHeight : rect.height;
        if (clipX && innerWidth > 0) {
          bounds.left = Math.max(bounds.left, rect.left + cur.clientLeft);
          bounds.right = Math.min(bounds.right, rect.left + cur.clientLeft + innerWidth);
        }
        if (clipY && innerHeight > 0) {
          bounds.top = Math.max(bounds.top, rect.top + cur.clientTop);
          bounds.bottom = Math.min(bounds.bottom, rect.top + cur.clientTop + innerHeight);
        }
      }
    }
    cur = cur.parentElement;
  }
}

function getVisibleClipRect(
  startEl: HTMLElement,
  alwaysByViewport: boolean | undefined,
  ignoreImplicitScrollPair = false,
): RectLike | null {
  const doc = startEl.ownerDocument || document;
  const win = doc.defaultView || window;
  const docEl = doc.documentElement;
  const body = doc.body;

  const viewportWidth = docEl.clientWidth || win.innerWidth || 0;
  const viewportHeight = docEl.clientHeight || win.innerHeight || 0;

  const bounds = {
    left: alwaysByViewport === false ? -Infinity : 0,
    top: alwaysByViewport === false ? -Infinity : 0,
    right: alwaysByViewport === false ? Infinity : viewportWidth,
    bottom: alwaysByViewport === false ? Infinity : viewportHeight,
  };

  intersectElementAncestors(
    startEl,
    body,
    docEl,
    win,
    bounds,
    new Set<HTMLElement>(),
    ignoreImplicitScrollPair,
  );

  if (!Number.isFinite(bounds.left)) bounds.left = 0;
  if (!Number.isFinite(bounds.top)) bounds.top = 0;
  if (!Number.isFinite(bounds.right)) bounds.right = viewportWidth;
  if (!Number.isFinite(bounds.bottom)) bounds.bottom = viewportHeight;

  if (bounds.right <= bounds.left || bounds.bottom <= bounds.top) {
    return null;
  }

  return {
    left: bounds.left,
    top: bounds.top,
    right: bounds.right,
    bottom: bounds.bottom,
    width: bounds.right - bounds.left,
    height: bounds.bottom - bounds.top,
  };
}

function findArrowElement(source: HTMLElement): HTMLElement | null {
  let container: HTMLElement = source;
  for (let i = 0; i < source.children.length; i += 1) {
    const child = source.children[i];
    if (
      child instanceof HTMLElement &&
      Array.from(child.classList).some(cls => cls.endsWith('-content'))
    ) {
      container = child;
      break;
    }
  }
  for (let i = 0; i < container.children.length; i += 1) {
    const child = container.children[i];
    if (
      child instanceof HTMLElement &&
      Array.from(child.classList).some(cls => cls.endsWith('-arrow'))
    ) {
      return child;
    }
  }
  return null;
}

function resetArrowStyle(arrowEl: HTMLElement | null) {
  if (!arrowEl) return;
  const touched = ARROW_STYLE_KEYS_MAP.get(arrowEl);
  if (!touched || touched.size === 0) return;
  touched.forEach(key => {
    arrowEl.style[key] = '';
  });
  touched.clear();
}

function setArrowStyleProp(
  arrowEl: HTMLElement,
  key: 'left' | 'right' | 'top' | 'bottom',
  value: string,
) {
  let touched = ARROW_STYLE_KEYS_MAP.get(arrowEl);
  if (!touched) {
    touched = new Set();
    ARROW_STYLE_KEYS_MAP.set(arrowEl, touched);
  }
  arrowEl.style[key] = value;
  touched.add(key);
}

function clearArrowStyleProp(arrowEl: HTMLElement, key: 'left' | 'right' | 'top' | 'bottom') {
  const touched = ARROW_STYLE_KEYS_MAP.get(arrowEl);
  if (touched?.has(key)) {
    arrowEl.style[key] = '';
    touched.delete(key);
  }
}

function shiftSourceByDelta(source: HTMLElement, deltaX: number, deltaY: number, align: AlignType) {
  if (align.useCssTransform) {
    return;
  }
  const win = source.ownerDocument?.defaultView || window;
  if (Math.abs(deltaX) >= 1) {
    if (align.useCssRight) {
      const cur = parseFloat(source.style.right || win.getComputedStyle(source).right) || 0;
      source.style.right = `${cur - deltaX}px`;
    } else {
      const cur = parseFloat(source.style.left || win.getComputedStyle(source).left) || 0;
      source.style.left = `${cur + deltaX}px`;
    }
  }
  if (Math.abs(deltaY) >= 1) {
    if (align.useCssBottom) {
      const cur = parseFloat(source.style.bottom || win.getComputedStyle(source).bottom) || 0;
      source.style.bottom = `${cur - deltaY}px`;
    } else {
      const cur = parseFloat(source.style.top || win.getComputedStyle(source).top) || 0;
      source.style.top = `${cur + deltaY}px`;
    }
  }
}

function clampCrossAxis(
  desired: number,
  sourceLen: number,
  visibleStart: number,
  visibleEnd: number,
  targetStart: number,
  targetEnd: number,
  arrowMargin: number,
): number {
  const minPos = visibleStart;
  const maxPos = visibleEnd - sourceLen;

  if (maxPos < minPos) {
    return Math.max(maxPos, Math.min(minPos, desired));
  }

  const targetLen = targetEnd - targetStart;
  const inset = Math.min(arrowMargin, targetLen / 2);

  if (desired < minPos) {
    const limitEnd = targetEnd - inset;
    return Math.max(desired, Math.min(minPos, limitEnd));
  }
  if (desired > maxPos) {
    const limitStart = targetStart + inset - sourceLen;
    return Math.min(desired, Math.max(maxPos, limitStart));
  }
  return desired;
}

function isRectCompletelyOutside(
  left: number,
  top: number,
  width: number,
  height: number,
  clip: RectLike,
): boolean {
  return (
    left + width <= clip.left ||
    left >= clip.right ||
    top + height <= clip.top ||
    top >= clip.bottom
  );
}

export function shouldUseAutoShift(align: AlignType | undefined): align is AlignType {
  const overflow = align?.overflow as
    | (AlignType['overflow'] & { resizeWidth?: boolean; resizeHeight?: boolean })
    | undefined;
  return !!(
    align?.points &&
    align.points.length >= 2 &&
    !align.useCssTransform &&
    !overflow?.resizeWidth &&
    !overflow?.resizeHeight &&
    (overflow?.adjustX || overflow?.adjustY || overflow?.shiftX || overflow?.shiftY)
  );
}

/**
 * Post-align refinement on top of `dom-align`:
 * 1. Measures un-squished popup dimensions (guarding against CSS right-edge shrink-to-fit).
 * 2. Computes the true visible clip rect (browser viewport intersected with scrollable ancestors).
 * 3. Flips primary axis (`top <-> bottom` / `left <-> right`) first toward the side with less overflow.
 * 4. Smoothly clamps/shifts ONLY along the cross axis (never overlapping the trigger along the primary
 *    stacking axis), releasing continuously so the popup scrolls out cleanly with its target.
 * 5. Dynamically tracks `.ant-*-arrow` toward the target center when shifted, and resets inline
 *    arrow styles whenever unshifted.
 */
export function applyAutoShift(
  source: HTMLElement,
  target: HTMLElement,
  align: AlignType | undefined,
  result: AlignResult,
): AlignResult {
  const arrowEl = findArrowElement(source);
  const overflow = align?.overflow;
  const canAdjustX = !!(overflow?.adjustX || overflow?.shiftX);
  const canAdjustY = !!(overflow?.adjustY || overflow?.shiftY);

  if (!align?.points || align.points.length < 2 || (!canAdjustX && !canAdjustY)) {
    resetArrowStyle(arrowEl);
    return result;
  }

  const sourceRect = source.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();

  if (
    (sourceRect.width === 0 && sourceRect.height === 0) ||
    (targetRect.width === 0 && targetRect.height === 0)
  ) {
    resetArrowStyle(arrowEl);
    return result;
  }

  // Guard against CSS shrink-to-fit squishing when an absolutely positioned popup
  // is currently placed near the right edge of its containing block.
  let sourceSize = { width: sourceRect.width, height: sourceRect.height };
  let wasUnsquished = false;
  if (!align.useCssTransform && !align.useCssRight) {
    const doc = source.ownerDocument || document;
    const win = doc.defaultView || window;
    const offsetParent = source.offsetParent as HTMLElement | null;
    const parentRight = offsetParent
      ? offsetParent.getBoundingClientRect().right
      : doc.documentElement?.clientWidth || win.innerWidth || 0;
    if (parentRight > 0 && sourceRect.right >= parentRight - 2) {
      const prevLeft = source.style.left;
      if (prevLeft !== '0px') {
        source.style.left = '0px';
        const probeRect = source.getBoundingClientRect();
        source.style.left = prevLeft;
        if (probeRect.width > sourceRect.width + 0.5) {
          sourceSize = { width: probeRect.width, height: probeRect.height };
          wasUnsquished = true;
        }
      }
    }
  }

  const origPoints = [align.points[0], align.points[1]];
  const origOffset = normalizeOffset(align.offset as (number | string)[] | undefined, sourceSize);
  const origTargetOffset = normalizeOffset(align.targetOffset as (number | string)[] | undefined, {
    width: targetRect.width,
    height: targetRect.height,
  });

  const visibleRect = getVisibleClipRect(source, overflow?.alwaysByViewport);
  const targetClipRect = getVisibleClipRect(target, overflow?.alwaysByViewport, true);
  const basePos = computeAlignedPos(
    sourceSize,
    targetRect,
    origPoints,
    origOffset,
    origTargetOffset,
  );

  if (!visibleRect) {
    const deltaX = Math.round(basePos.left - sourceRect.left);
    const deltaY = Math.round(basePos.top - sourceRect.top);
    shiftSourceByDelta(source, deltaX, deltaY, align);
    resetArrowStyle(arrowEl);
    return {
      ...result,
      points: origPoints,
      offset: origOffset,
      targetOffset: origTargetOffset,
      overflow: {
        adjustX: false,
        adjustY: false,
      },
    };
  }

  const targetBounds = targetClipRect || visibleRect;
  const isTargetVisible =
    !!targetClipRect &&
    targetRect.right > Math.max(visibleRect.left, targetBounds.left) &&
    targetRect.left < Math.min(visibleRect.right, targetBounds.right) &&
    targetRect.bottom > Math.max(visibleRect.top, targetBounds.top) &&
    targetRect.top < Math.min(visibleRect.bottom, targetBounds.bottom);

  // Step 1: Independent vertical & horizontal flip towards the side with strictly less overflow
  let finalPoints = [...origPoints];
  const finalOffset: [number, number] = [...origOffset];
  const finalTargetOffset: [number, number] = [...origTargetOffset];

  const tryFlipAxis = (axis: 'x' | 'y') => {
    const startKey = axis === 'y' ? 'top' : 'left';
    const endKey = axis === 'y' ? 'bottom' : 'right';
    const sizeKey = axis === 'y' ? 'height' : 'width';
    const offsetIdx = axis === 'y' ? 1 : 0;
    const regex = axis === 'y' ? /[tb]/gi : /[lr]/gi;
    const map: Record<string, string> = axis === 'y' ? { t: 'b', b: 't' } : { l: 'r', r: 'l' };

    const origOverflow =
      Math.max(0, visibleRect[startKey] - basePos[startKey]) +
      Math.max(0, basePos[startKey] + sourceSize[sizeKey] - visibleRect[endKey]);
    if (origOverflow <= 0.5) return;

    const flippedPoints = flipAxisPoints(origPoints, regex, map);
    if (flippedPoints[0] === origPoints[0] && flippedPoints[1] === origPoints[1]) return;

    const flippedOffset: [number, number] = [...origOffset];
    flippedOffset[offsetIdx] = -origOffset[offsetIdx];
    const flippedTargetOffset: [number, number] = [...origTargetOffset];
    flippedTargetOffset[offsetIdx] = -origTargetOffset[offsetIdx];

    const flippedPos = computeAlignedPos(
      sourceSize,
      targetRect,
      flippedPoints,
      flippedOffset,
      flippedTargetOffset,
    );
    const flippedOverflow =
      Math.max(0, visibleRect[startKey] - flippedPos[startKey]) +
      Math.max(0, flippedPos[startKey] + sourceSize[sizeKey] - visibleRect[endKey]);
    // Never flip from bottom/right into top/left clipping (e.g. negative top occluded by browser
    // chrome or negative left off viewport) when the original side still has meaningful room.
    const origVisibleLen = Math.max(
      0,
      Math.min(visibleRect[endKey], basePos[startKey] + sourceSize[sizeKey]) -
        Math.max(visibleRect[startKey], basePos[startKey]),
    );
    const introducesStartClip =
      basePos[startKey] >= visibleRect[startKey] - 0.5 &&
      flippedPos[startKey] < visibleRect[startKey] - 0.5 &&
      origVisibleLen >= Math.min(48, sourceSize[sizeKey] * 0.25);

    if (flippedOverflow < origOverflow - 0.5 && !introducesStartClip) {
      finalPoints = flipAxisPoints(finalPoints, regex, map);
      finalOffset[offsetIdx] = -finalOffset[offsetIdx];
      finalTargetOffset[offsetIdx] = -finalTargetOffset[offsetIdx];
    }
  };

  if (canAdjustY) {
    tryFlipAxis('y');
  }

  if (canAdjustX) {
    tryFlipAxis('x');
  }

  const desiredPos = computeAlignedPos(
    sourceSize,
    targetRect,
    finalPoints,
    finalOffset,
    finalTargetOffset,
  );

  // Determine placement stacking axis:
  // top*/bottom* -> vertical primary axis, horizontal cross-axis
  // left*/right* -> horizontal primary axis, vertical cross-axis
  const v0 = finalPoints[0].charAt(0);
  const v1 = finalPoints[1].charAt(0);
  const h0 = finalPoints[0].charAt(1);
  const h1 = finalPoints[1].charAt(1);
  const isVerticalPlacement = (v0 === 'b' && v1 === 't') || (v0 === 't' && v1 === 'b');
  const isHorizontalPlacement = (h0 === 'r' && h1 === 'l') || (h0 === 'l' && h1 === 'r');

  const arrowWidth = arrowEl?.offsetWidth || 16;
  const arrowHeight = arrowEl?.offsetHeight || 16;
  const arrowMarginX = Math.min(
    sourceSize.width / 2,
    Math.max(arrowWidth / 2 + 10, ARROW_MIN_MARGIN),
  );
  const arrowMarginY = Math.min(
    sourceSize.height / 2,
    Math.max(arrowHeight / 2 + 10, ARROW_MIN_MARGIN),
  );

  // Step 2: Smooth cross-axis edge shift with continuous scroll-out release.
  // Never clamp along the primary stacking axis so a top/bottom popup never overlaps
  // its trigger vertically and a left/right popup never overlaps its trigger horizontally.
  let finalLeft = desiredPos.left;
  let finalTop = desiredPos.top;

  if (canAdjustX && !isHorizontalPlacement) {
    finalLeft = clampCrossAxis(
      desiredPos.left,
      sourceSize.width,
      visibleRect.left,
      visibleRect.right,
      targetRect.left,
      targetRect.right,
      arrowMarginX,
    );
  }

  if (canAdjustY && !isVerticalPlacement) {
    finalTop = clampCrossAxis(
      desiredPos.top,
      sourceSize.height,
      visibleRect.top,
      visibleRect.bottom,
      targetRect.top,
      targetRect.bottom,
      arrowMarginY,
    );
  }

  // Once the target, the shifted/flipped popup, AND the natural popup are ALL completely
  // outside the visible clip rect, cleanly reset back to the original un-flipped placement
  // offscreen without causing any visible jump.
  if (
    !isTargetVisible &&
    isRectCompletelyOutside(
      finalLeft,
      finalTop,
      sourceSize.width,
      sourceSize.height,
      targetBounds,
    ) &&
    isRectCompletelyOutside(
      basePos.left,
      basePos.top,
      sourceSize.width,
      sourceSize.height,
      targetBounds,
    )
  ) {
    const deltaX = Math.round(basePos.left - sourceRect.left);
    const deltaY = Math.round(basePos.top - sourceRect.top);
    shiftSourceByDelta(source, deltaX, deltaY, align);
    resetArrowStyle(arrowEl);
    return {
      ...result,
      points: origPoints,
      offset: origOffset,
      targetOffset: origTargetOffset,
      overflow: {
        adjustX: false,
        adjustY: false,
      },
    };
  }

  // Read arrow offsetParent geometry BEFORE mutating source styles to avoid extra forced reflow
  // (re-measure after shift only in the rare un-squished case so contentWidth is accurate).
  const arrowParent = (arrowEl?.offsetParent as HTMLElement | null) || source;
  let arrowParentRect =
    arrowEl && !wasUnsquished ? arrowParent.getBoundingClientRect() : sourceRect;
  let contentOffsetX = wasUnsquished ? 0 : arrowParentRect.left - sourceRect.left;
  let contentOffsetY = wasUnsquished ? 0 : arrowParentRect.top - sourceRect.top;
  let contentWidth = wasUnsquished ? sourceSize.width : arrowParentRect.width || sourceSize.width;
  let contentHeight = wasUnsquished
    ? sourceSize.height
    : arrowParentRect.height || sourceSize.height;

  const deltaX = Math.round(finalLeft - sourceRect.left);
  const deltaY = Math.round(finalTop - sourceRect.top);
  shiftSourceByDelta(source, deltaX, deltaY, align);

  if (arrowEl && wasUnsquished) {
    const shiftedSourceRect = source.getBoundingClientRect();
    arrowParentRect = arrowParent.getBoundingClientRect();
    contentOffsetX = arrowParentRect.left - shiftedSourceRect.left;
    contentOffsetY = arrowParentRect.top - shiftedSourceRect.top;
    contentWidth = arrowParentRect.width || sourceSize.width;
    contentHeight = arrowParentRect.height || sourceSize.height;
  }

  const shiftedX = Math.abs(finalLeft - desiredPos.left) > 0.5;
  const shiftedY = Math.abs(finalTop - desiredPos.top) > 0.5;

  // Step 3: Dynamic arrow tracking along the shifted cross-axis
  if (arrowEl) {
    if (isVerticalPlacement && shiftedX) {
      clearArrowStyleProp(arrowEl, 'top');
      clearArrowStyleProp(arrowEl, 'bottom');
      const newContentLeft = finalLeft + contentOffsetX;
      const targetCenterX = targetRect.left + targetRect.width / 2;
      const margin = Math.min(contentWidth / 2, Math.max(arrowWidth / 2 + 10, ARROW_MIN_MARGIN));
      const arrowCenterX = Math.max(
        margin,
        Math.min(contentWidth - margin, targetCenterX - newContentLeft),
      );
      if (h0 === 'c') {
        // Centered placements (`top` / `bottom`) have CSS `transform: translateX(-50%) ...`
        setArrowStyleProp(arrowEl, 'left', `${Math.round(arrowCenterX)}px`);
        clearArrowStyleProp(arrowEl, 'right');
      } else {
        setArrowStyleProp(arrowEl, 'left', `${Math.round(arrowCenterX - arrowWidth / 2)}px`);
        setArrowStyleProp(arrowEl, 'right', 'auto');
      }
    } else if (isHorizontalPlacement && shiftedY) {
      clearArrowStyleProp(arrowEl, 'left');
      clearArrowStyleProp(arrowEl, 'right');
      const newContentTop = finalTop + contentOffsetY;
      const targetCenterY = targetRect.top + targetRect.height / 2;
      const margin = Math.min(contentHeight / 2, Math.max(arrowHeight / 2 + 10, ARROW_MIN_MARGIN));
      const arrowCenterY = Math.max(
        margin,
        Math.min(contentHeight - margin, targetCenterY - newContentTop),
      );
      if (v0 === 'c') {
        // Centered placements (`left` / `right`) have CSS `transform: translateY(-50%) ...`
        setArrowStyleProp(arrowEl, 'top', `${Math.round(arrowCenterY)}px`);
        clearArrowStyleProp(arrowEl, 'bottom');
      } else {
        setArrowStyleProp(arrowEl, 'top', `${Math.round(arrowCenterY - arrowHeight / 2)}px`);
        setArrowStyleProp(arrowEl, 'bottom', 'auto');
      }
    } else {
      resetArrowStyle(arrowEl);
    }
  }

  return {
    ...result,
    points: finalPoints,
    offset: finalOffset,
    targetOffset: finalTargetOffset,
    overflow: {
      adjustX: shiftedX || !!result.overflow?.adjustX,
      adjustY: shiftedY || !!result.overflow?.adjustY,
    },
  };
}
