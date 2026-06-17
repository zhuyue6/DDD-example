import IDomainEvent from "../IDomainEvent";

export default class PageAddedEvent implements IDomainEvent {
  public readonly eventName: string = "PageAddedEvent";
  
  constructor() {
    
  }
}