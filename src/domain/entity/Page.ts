import Component from "./Component/Component";

interface PageConfig {
  readonly id: string;
}

export default class Page {
  private id: string;
  private components: Component[] = [];
  constructor(config: PageConfig) {
    this.id = config.id;
  }
  getId() {
    return this.id;
  }
  addComponent(component: Component) {
    this.components.push(component);
  }
  removeComponent(component: Component) {
    const matcher = this.components.findIndex(c => c.getId() === component.getId());
    if (matcher === -1) return;
    this.components.splice(matcher, 1);
  }
  getComponents() {
    return [...this.components];
  }
  getComponentById(id: string) {
    return this.components.find(c => c.getId() === id);
  }
}