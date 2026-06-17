import ComponentDTO from "./ComponentDTO";

/**
 * 样式组件展示DTO
 * 仅包含前端渲染需要的字段，不暴露领域对象的内部方法和私有属性
 */
export default interface StyleComponentDto extends ComponentDTO {
  color: string;
}