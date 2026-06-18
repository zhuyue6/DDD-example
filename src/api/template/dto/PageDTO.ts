import ComponentDTO from "./ComponentDTO";

export default interface PageDTO {
  id: string;
  width: number;
  height: number;
  components: ComponentDTO[]
}