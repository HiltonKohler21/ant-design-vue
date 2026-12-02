export interface SizeMapToken {
  /**
   * @nameZH XXL
   * @nameEN XXL Size
   * @desc 超大号尺寸变量，默认值为 48
   * @descEN Extra-extra-large size token, defaults to 48.
   * @default 48
   */
  sizeXXL: number;
  /**
   * @nameZH XL
   * @nameEN XL Size
   * @desc 特大号尺寸变量，默认值为 32
   * @descEN Extra-large size token, defaults to 32.
   * @default 32
   */
  sizeXL: number;
  /**
   * @nameZH LG
   * @nameEN LG Size
   * @desc 大号尺寸变量，默认值为 24
   * @descEN Large size token, defaults to 24.
   * @default 24
   */
  sizeLG: number;
  /**
   * @nameZH MD
   * @nameEN MD Size
   * @desc 中大号尺寸变量，默认值为 20
   * @descEN Medium size token, defaults to 20.
   * @default 20
   */
  sizeMD: number;
  /**
   * @nameZH MS
   * @nameEN MS Size
   * @desc 中等偏小尺寸变量，默认模式下与 size 一致，但在紧凑模式下会大于 size
   * @descEN Medium-small size token. Same as `size` by default, but slightly larger than `size` in compact mode.
   * @default 16
   */
  sizeMS: number;
  /**
   * @nameZH 默认
   * @nameEN Default Size
   * @desc 默认尺寸
   * @descEN Default base size token, defaults to 16.
   * @default 16
   */
  size: number;
  /**
   * @nameZH SM
   * @nameEN SM Size
   * @desc 小号尺寸变量，默认值为 12
   * @descEN Small size token, defaults to 12.
   * @default 12
   */
  sizeSM: number;
  /**
   * @nameZH XS
   * @nameEN XS Size
   * @desc 特小号尺寸变量，默认值为 8
   * @descEN Extra-small size token, defaults to 8.
   * @default 8
   */
  sizeXS: number;
  /**
   * @nameZH XXS
   * @nameEN XXS Size
   * @desc 超小号尺寸变量，默认值为 4
   * @descEN Extra-extra-small size token, defaults to 4.
   * @default 4
   */
  sizeXXS: number;
}

export interface HeightMapToken {
  // Control
  /**
   * @nameZH 更小的组件高度
   * @nameEN XS component height
   * @desc 更小尺寸的控件高度，通常用于组件内部的微型控件，如多选 Select 内部选项等
   * @descEN Extra small control height, typically used for controls inside a component such as Multiple Select inner selection items.
   * @default 16
   */
  controlHeightXS: number;

  /**
   * @nameZH 较小的组件高度
   * @nameEN SM component height
   * @desc 较小尺寸的控件高度，用于 small 尺寸的按钮、输入框等基础控件
   * @descEN Small control height, used for small-sized basic controls such as Button and Input.
   * @default 24
   */
  controlHeightSM: number;

  /**
   * @nameZH 较高的组件高度
   * @nameEN LG component height
   * @desc 较大尺寸的控件高度，用于 large 尺寸的按钮、输入框等基础控件
   * @descEN Large control height, used for large-sized basic controls such as Button and Input.
   * @default 40
   */
  controlHeightLG: number;
}
