import { Component } from "../../domain";
import { ComponentDto } from "../dto";

export default class ComponentDTOAssembler {
  static toDto(component: Component): ComponentDto {
    const componentDto: ComponentDto = {
      id: component.getId(),
      name: component.getName(),
      type: component.getType(),
      locked: component.getLock(),
      visible: component.getVisible(),
      x: component.getPosition().getX(),
      y: component.getPosition().getY()
    }
    return componentDto
  }
}