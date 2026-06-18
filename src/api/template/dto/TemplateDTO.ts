import PageDTO from "./PageDTO";

export default interface TemplateDTO {
  id: string;
  name: string;
  pages: PageDTO[]
}