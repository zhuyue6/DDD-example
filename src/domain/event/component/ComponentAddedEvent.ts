import IDomainEvent from "../IDomainEvent";

interface ComponentAddedEventConfig {
  componentId: string;
  pageId: string;
}

export default class ComponentAddedEvent implements IDomainEvent {
  public readonly eventName: string = "ComponentAddedEvent";
  private componentId: string;
  private pageId: string;
  constructor(config: ComponentAddedEventConfig) {
    this.componentId = config.componentId;
    this.pageId = config.pageId;
  }
  getComponentId(): string {
    return this.componentId;
  }
  getPageId(): string {
    return this.pageId;
  }
}