export interface AddComponentCommandProps {
  readonly templateId: string;
  readonly pageId: string;
  readonly componentId?: string;
  readonly type: string;
  readonly name: string;
  readonly x: number;
  readonly y: number;
}

export default class AddComponentCommand implements AddComponentCommandProps {
  readonly templateId: string;
  readonly pageId: string;
  readonly type: string;
  readonly componentId?: string;
  readonly name: string;
  readonly x: number;
  readonly y: number;

  constructor(props: AddComponentCommandProps) {
    this.templateId = props.templateId;
    this.pageId = props.pageId;
    this.componentId = props.componentId;
    this.x = props.x; 
    this.y = props.y;
    this.type = props.type;
    this.name = props.name;
  }
}