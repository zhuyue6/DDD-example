import { RectangleComponent } from "../../../domain";
import { RectangleComponentDTO } from "../../dto";
import ComponentDTOAssembler from "./ComponentDTOAssembler";

export default class RectangleComponentDTOAssembler {
  static toDto(component: RectangleComponent): RectangleComponentDTO {
    const rectangleComponentDTO: RectangleComponentDTO = {
      ...ComponentDTOAssembler.toDto(component),
    }
    return rectangleComponentDTO
  }
}