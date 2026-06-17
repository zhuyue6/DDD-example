import PageDto from "./PageDto";

export default interface TemplateDto {
  id: string;
  name: string;
  pages: PageDto[]
}