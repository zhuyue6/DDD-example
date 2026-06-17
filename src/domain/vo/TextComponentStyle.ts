import ComponentStyle, { ComponentStyleConfig } from "./ComponentStyle";

export interface TextComponentStyleConfig extends ComponentStyleConfig {
  fontSize: number;
  fontWeight: number;
  fontFamily: string;
}

export default class TextComponentStyle extends ComponentStyle {
  private fontSize: number;
  private fontWeight: number;
  private fontFamily: string;
  constructor(config: TextComponentStyleConfig) {
    super({ color: config.color });
    this.fontSize = config.fontSize;
    this.fontWeight = config.fontWeight;
    this.fontFamily = config.fontFamily;
  }
  getFontSize(): number {
    return this.fontSize;
  }
  getFontWeight(): number {
    return this.fontWeight;
  }
  getFontFamily(): string {
    return this.fontFamily;
  }
}