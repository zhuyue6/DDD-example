import { IDomainEventBus } from "../event";
import Page from "./Page";
import { Component } from "./component";
import { 
  ComponentAddedEvent, 
  ComponentRemovedEvent,
  PageAddedEvent,
  PageRemovedEvent,
  ComponentAlignEvent
} from "../event";
import { ComponentAlignService, AlignType } from "../service";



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
  getId(): string {
    return this.id;
  }
  getName(): string {
    return this.name;
  }
  getPageById(id: string): Page | undefined {
    return this.pages.find(p => p.getId() === id);
  }
  getPages(): Page[] {
    return [...this.pages];
  }
  addPage(page: Page): void {
    const existPage = this.getPageById(page.getId());
    if (existPage) return;
    this.pages.push(page);
    this.eventBus.emit(new PageAddedEvent());
  }
  removePage(page: Page): void {
    const existPage = this.getPageById(page.getId());
    if (!existPage) return;
    this.eventBus.emit(new PageRemovedEvent());
  }
  getComponents(): Component[] {
    const components: Component[] = [];
    this.pages.forEach(page => {
      page.getComponents().forEach(component => {
        components.push(component);
      });
    });
    return components;
  }
  getComponentById(componentId: string): Component | undefined {
    for (const page of this.pages) {
      const component = page.getComponentById(componentId);
      if (component) return component;
    }
  }
  getComponentByIds(componentIds: string[]): Component[] {
    const components: Component[] = [];
    for (const page of this.pages) {
      for (const componentId of componentIds) {
        const component = page.getComponentById(componentId);
        if (component) components.push(component);
      }
    }
    return components;
  }
  addComponent(component: Component, pageId: Page['id']): void {
    const page = this.getPageById(pageId);
    if (!page) return;
    page.addComponent(component);
    this.eventBus.emit(new ComponentAddedEvent({ componentId: component.getId(), pageId: pageId }));
  }
  removeComponent(component: Component, pageId: Page['id']): void {
    const page = this.getPageById(pageId);
    if (!page) return;
    page.removeComponent(component);
    this.eventBus.emit(new ComponentRemovedEvent());
  }
  alignComponents(componentIds: string[], type: AlignType): void {
    const components = this.getComponentByIds(componentIds);
    ComponentAlignService.alignComponents(components, type);
    this.eventBus.emit(new ComponentAlignEvent(componentIds, type));
  }
}