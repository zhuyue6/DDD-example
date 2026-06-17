import { Page } from "../../domain";
import { PageDTO } from "../dto";
import { ComponentDTOAssembler } from "./component";

export default class PageDTOAssembler {
  static toDto(page: Page): PageDTO {
    const pageDto: PageDTO = {
      id: page.getId(),
      width: page.getWidth(),
      height: page.getHeight(),
      components: page.getComponents().map(component => ComponentDTOAssembler.toDto(component))
    }
    return pageDto
  }
}