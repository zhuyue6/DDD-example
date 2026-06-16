import Template from "../entity/Template";

export default class TemplateRepository {
  private data: Map<string, Template> = new Map();
  private currentTemplateId: string | null = null;
  getCurrent() {
    if (!this.currentTemplateId) {
        return null;
    }
    return this.data.get(this.currentTemplateId);
  }
}
