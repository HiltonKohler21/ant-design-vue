import type { ColorPalettes } from '../presetColors';
import type { SeedToken } from '../seeds';
import type { SizeMapToken, HeightMapToken } from './size';
import type { ColorMapToken } from './colors';
import type { StyleMapToken } from './style';
import type { FontMapToken } from './font';

export * from './colors';
export * from './style';
export * from './size';
export * from './font';

export interface CommonMapToken extends StyleMapToken {
  // Motion
  /**
   * @nameZH 快速动画时长
   * @nameEN Fast Motion Duration
   * @desc 较快的动效持续时间，适用于悬浮、微交互等轻量级反馈动画
   * @descEN Fast animation duration, suitable for lightweight micro-interaction feedback such as hover states.
   * @default 0.1s
   */
  motionDurationFast: string;
  /**
   * @nameZH 中速动画时长
   * @nameEN Mid Motion Duration
   * @desc 中等速度的动效持续时间，适用于常规组件展开、切换等过渡动画
   * @descEN Medium animation duration, suitable for standard component transitions such as expand and toggle.
   * @default 0.2s
   */
  motionDurationMid: string;
  /**
   * @nameZH 慢速动画时长
   * @nameEN Slow Motion Duration
   * @desc 较慢的动效持续时间，适用于模态框、抽屉、大幅度位移等大型交互动画
   * @descEN Slow animation duration, suitable for larger transitions such as modals, drawers, and major layout changes.
   * @default 0.3s
   */
  motionDurationSlow: string;
}

// ======================================================================
// ==                         Map Token                         ==
// ======================================================================
// 🔥🔥🔥🔥🔥🔥🔥 DO NOT MODIFY THIS. PLEASE CONTACT DESIGNER. 🔥🔥🔥🔥🔥🔥🔥

export interface MapToken
  extends SeedToken,
    ColorPalettes,
    ColorMapToken,
    SizeMapToken,
    HeightMapToken,
    StyleMapToken,
    FontMapToken,
    CommonMapToken {}
