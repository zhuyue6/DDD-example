import { RectangleComponent } from "../../../domain";
import { RectangleComponentDTO } from "../../dto";
import StyleComponentDTOAssembler from "./StyleComponentDTOAssembler";

export default class RectangleComponentDTOAssembler {
  static toDto(component: RectangleComponent): RectangleComponentDTO {
    const rectangleComponentDTO: RectangleComponentDTO = {
      ...StyleComponentDTOAssembler.toDto(component),
    }
    return rectangleComponentDTO
  }
}