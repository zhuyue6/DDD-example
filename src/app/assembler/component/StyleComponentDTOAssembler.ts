import { StyleComponent } from "../../../domain";
import { StyleComponentDTO } from "../../dto";
import ComponentDTOAssembler from "./ComponentDTOAssembler";

export default class StyleComponentDTOAssembler {
  static toDto(component: StyleComponent): StyleComponentDTO {
    const rectangleComponentDTO: StyleComponentDTO = {
      ...ComponentDTOAssembler.toDto(component),
      color: component.getStyle().getColor(),
    }
    return rectangleComponentDTO
  }
}