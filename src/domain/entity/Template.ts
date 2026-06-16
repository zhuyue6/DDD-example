import { IDomainEventBus } from "../event";
import Page from "./Page";
import { Component } from "./Component";
import { 
  ComponentAddedEvent, 
  ComponentRemovedEvent,
  PageAddedEvent,
  PageRemovedEvent
} from "../event";

interface TemplateConfig {
  readonly id: string;
  name: string;
}

export default class Template {
  private id: string;
  private name: string;
  private pages: Page[] = [];
  private eventBus: IDomainEventBus;
  constructor(
    config: TemplateConfig,
    eventBus: IDomainEventBus
  ) {
    this.id = config.id;
    this.name = config.name;
    this.eventBus = eventBus;
  }
  getId() {
    return this.id;
  }
  getName() {
    return this.name;
  }
  addPage(page: Page) {
    this.pages.push(page);
    this.eventBus.emit(new PageAddedEvent());
  }
  removePage(page: Page) {
    this.pages = this.pages.filter(p => p.getId() !== page.getId());
    this.eventBus.emit(new PageRemovedEvent());
  }
  addComponent(component: Component, pageIndex: number) {
    this.pages[pageIndex].addComponent(component);
    this.eventBus.emit(new ComponentAddedEvent());
  }
  removeComponent(component: Component, pageIndex: number) {
    this.pages[pageIndex].removeComponent(component);
    this.eventBus.emit(new ComponentRemovedEvent());
  }
  getComponents() {
    const components: Component[] = [];
    this.pages.forEach(page => {
      page.getComponents().forEach(component => {
        components.push(component);
      });
    });
    return components;
  }
  getComponentById(id: string) {
    const components: Component[] = this.getComponents();
    return components.find(c => c.getId() === id);
  }
}