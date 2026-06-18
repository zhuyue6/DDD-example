/**
 * 基础组件展示DTO
 * 仅包含前端渲染需要的字段，不暴露领域对象的内部方法和私有属性
 */

export default interface ComponentDTO {
  id: string;
  componentId: string;
  name: string;
  type: string;
  locked: boolean;
  visible: boolean;
  width: number;
  height: number;
  x: number
  y: number
}