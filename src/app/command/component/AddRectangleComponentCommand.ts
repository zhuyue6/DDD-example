import AddStyleComponentCommand, { AddStyleComponentCommandProps } from "./AddStyleComponentCommand";

interface AddRectangleComponentCommandProps extends AddStyleComponentCommandProps  {
  
}

export default class AddRectangleComponentCommand extends AddStyleComponentCommand implements AddRectangleComponentCommandProps {
  constructor(props: AddRectangleComponentCommandProps) {
    super(props);
  }
}