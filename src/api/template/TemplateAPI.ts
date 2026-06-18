import http from "../http"
import { TemplateDTO } from "./dto"

export default class TemplateAPI {
  static addTemplate(template: TemplateDTO): Promise<void> {
    return http.post('/template', template)
  }
}
