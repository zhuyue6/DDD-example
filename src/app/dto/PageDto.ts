import { ComponentDTO } from "./component";

export default interface PageDTO {
  id: string;
  width: number;
  height: number;
  components: ComponentDTO[]
}