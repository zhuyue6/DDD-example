import { Position } from "../../vo";

export interface ComponentConfig {
  readonly id: string;
  name: string;
  type: string;
  locked: boolean;
  visible: boolean;
  position: Position;
}

export default class Component {
  private id: string;
  private name: string;
  private type: string;
  private locked: boolean = false;
  private visible: boolean = true;
  private position: Position;
  constructor(config: ComponentConfig) {
    this.id = config.id;
    this.name = config.name;
    this.type = config.type;
    this.position = config.position;
  }
  getId(): string {
    return this.id;
  }
  getName(): string {
    return this.name;
  }
  getType(): string {
    return this.type;
  }
  setLock(locked: boolean): void {
    this.locked = locked;
  }
  getLock(): boolean {
    return this.locked;
  }
  setVisible(visible: boolean): void {
    this.visible = visible;
  }
  getVisible(): boolean {
    return this.visible;
  }
  setPosition(position: Position): void {
    this.position = position
  }
  getPosition(): Position {
    return this.position;
  }
}