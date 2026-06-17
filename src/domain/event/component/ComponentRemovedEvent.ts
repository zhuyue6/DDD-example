import IDomainEvent from "../IDomainEvent";

export default class ComponentRemovedEvent implements IDomainEvent {
  public readonly eventName: string = "ComponentRemovedEvent";
  
  constructor() {
    
  }
}