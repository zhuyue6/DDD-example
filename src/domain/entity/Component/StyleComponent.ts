import { ComponentStyle } from "../../vo";
import Component, { ComponentConfig } from "./Component";

export interface StyleComponentConfig extends ComponentConfig {
  style: ComponentStyle;
}

export default class StyleComponent extends Component {
  private style: ComponentStyle;
  constructor(config: StyleComponentConfig) {
    const { style, ...componentConfig } = config;
    super(componentConfig);
    this.style = config.style;
  }
  setStyle(style: ComponentStyle): void {
    this.style = style;
  }
  getStyle(): ComponentStyle {
    return this.style;
  }
}