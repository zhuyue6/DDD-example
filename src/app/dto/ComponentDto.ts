/**
 * 组件展示DTO
 * 仅包含前端渲染需要的字段，不暴露领域对象的内部方法和私有属性
 */

export default interface ComponentDto {
  id: string;
  name: string;
  type: string;
  locked: boolean;
  visible: boolean;
  x: number
  y: number
}