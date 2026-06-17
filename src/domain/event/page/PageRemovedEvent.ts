import IDomainEvent from "../IDomainEvent";

export default class PageRemovedEvent implements IDomainEvent {
  public readonly eventName: string = "PageRemovedEvent";
  
  constructor() {
    
  }
}