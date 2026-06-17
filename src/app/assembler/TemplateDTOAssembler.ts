import { Template } from "../../domain";
import { TemplateDto } from "../dto";
import PageDTOAssembler from "./PageDTOAssembler";

export default class TemplateDTOAssembler {
  static toDto(template: Template): TemplateDto {
    const templateDto: TemplateDto = {
      id: template.getId(),
      name: template.getName(),
      pages: template.getPages().map(page => PageDTOAssembler.toDto(page))
    }
    return templateDto
  }
}