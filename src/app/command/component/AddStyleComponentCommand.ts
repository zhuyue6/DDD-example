import  AddComponentCommand, { AddComponentCommandBaseProps } from "./AddComponentCommand";
import { type CreateStyleComponentProps } from "../../../domain/service";

interface AddStyleComponentCommandProps extends AddComponentCommandBaseProps, CreateStyleComponentProps  {
  
}

export default class AddStyleComponentCommand extends AddComponentCommand implements AddStyleComponentCommandProps {
  readonly color: string;
  constructor(props: AddStyleComponentCommandProps) {
    super(props);
  }
}