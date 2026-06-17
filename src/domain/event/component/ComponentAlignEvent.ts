import { AlignType } from "../../service";

export default class ComponentAlignEvent {
  public readonly eventName: string = "ComponentAlignEvent";
  private componentIds: string[];
  private type: AlignType;
  constructor(componentIds: string[], type: AlignType) {
    this.componentIds = componentIds;
    this.type = type;
  }
  getComponentIds(): string[] {
    return this.componentIds;
  }
  getType(): AlignType {
    return this.type;
  }
}