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
  getId() {
    return this.id;
  }
  getName() {
    return this.name;
  }
  getType() {
    return this.type;
  }
  setLock(locked: boolean) {
    this.locked = locked;
  }
  getLock() {
    return this.locked;
  }
  setVisible(visible: boolean) {
    this.visible = visible;
  }
  getVisible() {
    return this.visible;
  }
  setPosition(position: Position) {
    this.position = position
  }
  getPosition() {
    return this.position;
  }
}