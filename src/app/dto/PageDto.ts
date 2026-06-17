import ComponentDto from "./ComponentDto";

export default interface PageDto {
  id: string;
  width: number;
  height: number;
  components: ComponentDto[]
}