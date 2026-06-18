import { IDrawService } from "./port";
import { IDomainEventBus } from "../domain/event"
import { TemplateRepository } from "../domain/repository"
import { ComponentFactoryService } from '../domain/service'
import { DrawEventSubscriber } from "./subscriber";
import { AddRectangleComponentCommand } from "./command/component"

export default class TemplateDesignService {
  constructor(
    private drawingService: IDrawService,
    private templateRepository: TemplateRepository,
    private eventBus: IDomainEventBus,
    private componentFactoryService: ComponentFactoryService
  ) {
    // 初始化事件订阅者
    this.initEventSubscribers();
  }

  /**
   * 初始化事件订阅者
   * 领域事件的副作用（组件更新）全部在这里注册
   */
  initEventSubscribers(): void {
    new DrawEventSubscriber(this.eventBus, this.drawingService, this.templateRepository);
  }

  /** 
   * 添加矩形组件
   * @param componentCommand 组件命令
   */
  addRectangleComponent(addRectangleComponentCommand: AddRectangleComponentCommand): void {
    const template = this.templateRepository.getCurrent()
    if (!template) {
      return console.error("Template not found");
    }

    const { pageId, ...props } = addRectangleComponentCommand;
    // 创建矩形组件
    const component = this.componentFactoryService.createRectangleComponent(props);
    // 添加到模板
    template.addComponent(component, pageId);
    // 添加到画布
    this.drawingService.addComponent(component);
  }
}