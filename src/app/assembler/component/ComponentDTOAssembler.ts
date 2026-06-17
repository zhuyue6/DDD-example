import { Component } from "../../../domain";
import { ComponentDTO } from "../../dto";

export default class ComponentDTOAssembler {
  static toDto(component: Component): ComponentDTO {
    const componentDTO: ComponentDTO = {
      id: '1',
      componentId: component.getId(),
      name: component.getName(),
      type: component.getType(),
      locked: component.getLock(),
      visible: component.getVisible(),
      width: component.getWidth(),
      height: component.getHeight(),
      x: component.getPosition().getX(),
      y: component.getPosition().getY()
    }
    return componentDTO
  }
}