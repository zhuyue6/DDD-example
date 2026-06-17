import Component from "./component/Component";

interface PageConfig {
  readonly id: string;
}

export default class Page {
  private id: string;
  private components: Component[] = [];
  private width: number;
  private height: number;
  constructor(config: PageConfig) {
    this.id = config.id;
  }
  getId(): string {
    return this.id;
  }
  getWidth(): number {
    return this.width;
  }
  getHeight(): number {
    return this.height;
  }
  addComponent(component: Component): void {
    this.components.push(component);
  }
  removeComponent(component: Component): void {
    const matcher = this.components.findIndex(c => c.getId() === component.getId());
    if (matcher === -1) return;
    this.components.splice(matcher, 1);
  }
  getComponents(): Component[] {
    return [...this.components];
  }
  getComponentById(id: string): Component | undefined {
    return this.components.find(c => c.getId() === id);
  }
}