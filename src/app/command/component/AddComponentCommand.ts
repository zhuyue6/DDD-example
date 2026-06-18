export interface AddComponentCommandProps {
  readonly pageId: string;
  readonly componentId?: string;
  readonly type: string;
  readonly name: string;
  readonly x: number;
  readonly y: number;
  readonly width: number
  readonly height: number
  readonly locked: boolean
  readonly visible: boolean
}
export default class AddComponentCommand implements AddComponentCommandProps {
  readonly pageId: string;
  readonly type: string;
  readonly componentId?: string;
  readonly name: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly locked: boolean;
  readonly visible: boolean;

  constructor(props: AddComponentCommandProps) {
    this.pageId = props.pageId;
    this.componentId = props.componentId;
    this.x = props.x; 
    this.y = props.y;
    this.type = props.type;
    this.name = props.name;
    this.width = props.width;
    this.height = props.height;
    this.locked = props.locked;
    this.visible = props.visible;
  }
}