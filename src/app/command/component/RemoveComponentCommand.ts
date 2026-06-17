interface RemoveComponentCommandProps {
  readonly templateId: string;
  readonly pageId: string;
  readonly componentId: string;
}

export default class DeleteComponentCommand implements RemoveComponentCommandProps {
  readonly templateId: string;
  readonly pageId: string;
  readonly componentId: string;

  constructor(props: RemoveComponentCommandProps) {
    this.templateId = props.templateId;
    this.pageId = props.pageId;
    this.componentId = props.componentId;
  }
}