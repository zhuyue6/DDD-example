import { Component } from "../../domain";


export default interface IDrawService {
  /** 初始化画布 */
  init(container: HTMLElement, width: number, height: number): void;

  /** 添加组件到画布 */
  addComponent(component: Component): void;

  /** 更新画布上的组件 */
  updateComponent(component: Component): void;

  /** 移除画布上的组件 */
  removeComponent(componentId: string): void;

  /** 清空画布 */
  clear(): void;

  /** 注册组件移动回调（画布交互 → 应用层） */
  onComponentMoving(callback: (componentId: string, x: number, y: number) => void): void;
}