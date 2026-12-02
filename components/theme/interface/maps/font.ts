export interface FontMapToken {
  // Font Size
  /**
   * @nameZH 小号字号
   * @nameEN Small Font Size
   * @desc 较小号字体大小，用于次要信息、辅助文本、小尺寸控件等场景
   * @descEN Small font size, used for secondary information, helper text, and small controls.
   * @default 12
   */
  fontSizeSM: number;
  /**
   * @nameZH 默认字号
   * @nameEN Default Font Size
   * @desc 设计系统中使用最广泛的默认字体大小
   * @descEN Default font size most widely used across the design system.
   * @default 14
   */
  fontSize: number;
  /**
   * @nameZH 大号字号
   * @nameEN Large Font Size
   * @desc 较大号字体大小，用于标题、大尺寸控件等场景
   * @descEN Large font size, used for titles and large controls.
   * @default 16
   */
  fontSizeLG: number;
  /**
   * @nameZH 特大号字号
   * @nameEN Extra Large Font Size
   * @desc 特大号字体大小，用于需要突出强调的标题或数值展示
   * @descEN Extra large font size, used for prominent headings or highlighted figures.
   * @default 20
   */
  fontSizeXL: number;

  /**
   * @nameZH 一级标题字号
   * @nameEN Heading 1 Font Size
   * @desc H1 标签所使用的字号
   * @descEN Font size used for H1 headings.
   * @default 38
   */
  fontSizeHeading1: number;
  /**
   * @nameZH 二级标题字号
   * @nameEN Heading 2 Font Size
   * @desc h2 标签所使用的字号
   * @descEN Font size used for H2 headings.
   * @default 30
   */
  fontSizeHeading2: number;
  /**
   * @nameZH 三级标题字号
   * @nameEN Heading 3 Font Size
   * @desc h3 标签使用的字号
   * @descEN Font size used for H3 headings.
   * @default 24
   */
  fontSizeHeading3: number;
  /**
   * @nameZH 四级标题字号
   * @nameEN Heading 4 Font Size
   * @desc h4 标签使用的字号
   * @descEN Font size used for H4 headings.
   * @default 20
   */
  fontSizeHeading4: number;
  /**
   * @nameZH 五级标题字号
   * @nameEN Heading 5 Font Size
   * @desc h5 标签使用的字号
   * @descEN Font size used for H5 headings.
   * @default 16
   */
  fontSizeHeading5: number;

  // LineHeight
  /**
   * @nameZH 默认行高
   * @nameEN Default Line Height
   * @desc 文本默认行高，对应默认字号 fontSize 的行高比例
   * @descEN Default line height ratio corresponding to the base fontSize.
   */
  lineHeight: number;
  /**
   * @nameZH 大号行高
   * @nameEN Large Line Height
   * @desc 大型文本行高，对应大号字号 fontSizeLG 的行高比例
   * @descEN Line height ratio for large text, corresponding to fontSizeLG.
   */
  lineHeightLG: number;
  /**
   * @nameZH 小号行高
   * @nameEN Small Line Height
   * @desc 小型文本行高，对应小号字号 fontSizeSM 的行高比例
   * @descEN Line height ratio for small text, corresponding to fontSizeSM.
   */
  lineHeightSM: number;

  /**
   * @nameZH 一级标题行高
   * @nameEN Heading 1 Line Height
   * @desc H1 标题的行高比例
   * @descEN Line height ratio for H1 headings.
   */
  lineHeightHeading1: number;
  /**
   * @nameZH 二级标题行高
   * @nameEN Heading 2 Line Height
   * @desc H2 标题的行高比例
   * @descEN Line height ratio for H2 headings.
   */
  lineHeightHeading2: number;
  /**
   * @nameZH 三级标题行高
   * @nameEN Heading 3 Line Height
   * @desc H3 标题的行高比例
   * @descEN Line height ratio for H3 headings.
   */
  lineHeightHeading3: number;
  /**
   * @nameZH 四级标题行高
   * @nameEN Heading 4 Line Height
   * @desc H4 标题的行高比例
   * @descEN Line height ratio for H4 headings.
   */
  lineHeightHeading4: number;
  /**
   * @nameZH 五级标题行高
   * @nameEN Heading 5 Line Height
   * @desc H5 标题的行高比例
   * @descEN Line height ratio for H5 headings.
   */
  lineHeightHeading5: number;
}
