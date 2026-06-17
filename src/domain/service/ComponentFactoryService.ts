export default class ComponentFactoryService {
  static createComponent(type: string): Component {
    return new Component(type);
  }
}