import ComponentStyle from "./ComponentStyle";

interface TextComponentStyleConfig {
  width: number;
  height: number;
  color: string;
  fontSize: number;
  fontWeight: number;
  fontFamily: string;
}

export default class TextComponentStyle extends ComponentStyle {
  private color: string; 
  private fontSize: number;
  private fontWeight: number;
  private fontFamily: string;
  constructor(config: TextComponentStyleConfig) {
    super(config.width, config.height);
    this.color = config.color;
    this.fontSize = config.fontSize;
    this.fontWeight = config.fontWeight;
    this.fontFamily = config.fontFamily;
  }
  getColor() {
    return this.color;
  }
  getFontSize() {
    return this.fontSize;
  }
  getFontWeight() {
    return this.fontWeight;
  }
  getFontFamily() {
    return this.fontFamily;
  }
}