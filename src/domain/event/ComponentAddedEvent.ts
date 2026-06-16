import IDomainEvent from "./IDomainEvent";

export default class ComponentAddedEvent implements IDomainEvent {
  public readonly eventName: string = "ComponentAddedEvent";
  
  constructor() {
    
  }
}