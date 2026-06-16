import StyleComponent, { StyleComponentConfig } from "./StyleComponent";

interface TextComponentConfig extends StyleComponentConfig {

}

export default class TextComponent extends StyleComponent {
  constructor(config: TextComponentConfig) {
    super(config);
  }
}