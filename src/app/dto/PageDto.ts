import { ComponentDTO } from "./component";

export default interface PageDto {
  id: string;
  width: number;
  height: number;
  components: ComponentDTO[]
}