import IDrawService from "./port/IDrawService";
import Repository from "../domain/repository";

export default class TemplateDesignService {
  private drawService: IDrawService;
  constructor(drawingService: IDrawService) {
    this.drawService = drawingService;
  }
  initEvent(): void {
    this.drawingService.init(container, width, height);
  }
  addTemplate(templateDto: TemplateDto): void {
    const template = new Template(templateDto);
    this.templateRepository.add(template);
  }
}