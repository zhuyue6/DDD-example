import  AddComponentCommand, { AddComponentCommandProps } from "./AddComponentCommand";
export interface AddStyleComponentCommandProps extends AddComponentCommandProps  {
  readonly color: string;
}

export default class AddStyleComponentCommand extends AddComponentCommand implements AddStyleComponentCommandProps {
  readonly color: string;
  constructor(props: AddStyleComponentCommandProps) {
    super(props);
  }
}