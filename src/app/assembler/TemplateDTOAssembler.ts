import { Template } from "../../domain";
import { TemplateDTO } from "../dto";
import PageDTOAssembler from "./PageDTOAssembler";

export default class TemplateDTOAssembler {
  static toDto(template: Template): TemplateDTO {
    const templateDto: TemplateDTO = {
      id: template.getId(),
      name: template.getName(),
      pages: template.getPages().map(page => PageDTOAssembler.toDto(page))
    }
    return templateDto
  }
}