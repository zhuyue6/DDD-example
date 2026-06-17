import Template from "../entity/Template";

export default class TemplateRepository {
  private data: Map<string, Template> = new Map();
  private currentTemplateId: string | null = null;
  getCurrent(): Template | undefined {
    if (!this.currentTemplateId) {
      return undefined;
    }
    return this.data.get(this.currentTemplateId);
  }
}
