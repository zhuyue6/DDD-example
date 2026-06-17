import StyleComponent, { StyleComponentConfig } from "./StyleComponent";

interface RectangleComponentConfig extends StyleComponentConfig {

}

export default class RectangleComponent extends StyleComponent {
  constructor(config: RectangleComponentConfig) {
    super(config);
  }
}