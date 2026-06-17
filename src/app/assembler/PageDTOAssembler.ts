import { Page } from "../../domain";
import { PageDto } from "../dto";
import ComponentDTOAssembler from "./ComponentDTOAssembler";

export default class PageDTOAssembler {
  static toDto(page: Page): PageDto {
    const pageDto: PageDto = {
      id: page.getId(),
      width: page.getWidth(),
      height: page.getHeight(),
      components: page.getComponents().map(component => ComponentDTOAssembler.toDto(component))
    }
    return pageDto
  }
}