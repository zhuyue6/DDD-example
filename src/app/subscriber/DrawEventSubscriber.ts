import  { type IDomainEventBus, TemplateRepository } from "../../domain"
import type { IDrawService } from "../port";

export default class DrawEventSubscriber {
  constructor(private readonly eventBus: IDomainEventBus,
    private readonly drawService: IDrawService,
    private readonly templateRepository: TemplateRepository) {
  }
}