import { 
  RectangleComponent
} from "../entity";
import { 
  Position,
  ComponentStyle
 } from "../vo";
import type { IGenerateId } from "../shared";

export interface CreateComponentProps {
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

export interface CreateStyleComponentProps extends CreateComponentProps {
  readonly color: string
}

export interface CreateRectangleComponentProps extends CreateStyleComponentProps {

}

export default class ComponentFactoryService {
  constructor(private readonly generateId: IGenerateId) {

  }
  createRectangleComponent(props: CreateRectangleComponentProps): RectangleComponent {
    const position = new Position(props.x, props.y);
    const style = new ComponentStyle({
      color: props.color,
    });
    const config = {
      // 如果传入了组件id，则使用传入的id，否则生成一个唯一的id
      id: props.componentId ?? this.generateId(),
      type: props.type,
      name: props.name,
      position,
      width: props.width,
      height: props.height,
      style,
      locked: props.locked,
      visible: props.visible,
    };
    const Component =  new RectangleComponent(config);
    return Component;
  }
}