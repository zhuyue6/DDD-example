import IDomainEvent from "../IDomainEvent";

export default class TemplateAddedEvent implements IDomainEvent {
  public readonly eventName: string = "TemplateAddedEvent";
  constructor() {
  }
}