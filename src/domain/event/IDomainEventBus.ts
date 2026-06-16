import IDomainEvent from "./IDomainEvent";

/** 领域事件处理器 */
export type DomainEventHandler<T extends IDomainEvent = IDomainEvent> = (
  event: T
) => void;

/**
 * 领域事件总线端口（由基础设施层实现）
 */
export default interface IDomainEventBus {
  /** 发布领域事件 */
  emit(event: IDomainEvent): void;

  /**
   * 订阅领域事件
   * @param event 用于获取 eventName 的事件描述（可为空实例）
   * @param callback 同一 eventName 仅保留一个监听器，重复订阅会覆盖
   */
  on<T extends IDomainEvent>(event: T, callback: DomainEventHandler<T>): void;

  /** 取消订阅；不传 callback 时清除该事件的全部监听 */
  off(event: IDomainEvent, callback?: DomainEventHandler): void;
}
