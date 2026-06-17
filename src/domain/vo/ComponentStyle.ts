export interface ComponentStyleConfig {
  color: string;
}

export default class ComponentStyle {
  private color: string;
  constructor(config: ComponentStyleConfig) {
    this.color = config.color;
  }
  getColor(): string {
    return this.color;
  }
}