import { AddComponentCommandBaseProps } from "./AddComponentCommand";
import AddStyleComponentCommand from "./AddStyleComponentCommand";
import { type CreateRectangleComponentProps } from "../../../domain/service";

interface AddRectangleComponentCommandProps extends AddComponentCommandBaseProps, CreateRectangleComponentProps  {
  
}

export default class AddRectangleComponentCommand extends AddStyleComponentCommand implements AddRectangleComponentCommandProps {
  constructor(props: AddRectangleComponentCommandProps) {
    super(props);
  }
}