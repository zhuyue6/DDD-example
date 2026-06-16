import {
  IDomainEvent,
  IDomainEventBus,
  DomainEventHandler,
} from "../../domain/event";

/**
 * 领域事件总线实现
 *
 * 按 eventName 路由，每个事件名同一时间只保留一个监听器
 */
export default class EventBus implements IDomainEventBus {
  /** eventName -> 监听器 */
  private listeners = new Map<string, DomainEventHandler>();

  emit(event: IDomainEvent): void {
    this.listeners.get(event.eventName)?.(event);
  }

  on<T extends IDomainEvent>(event: T, callback: DomainEventHandler<T>): void {
    this.listeners.set(event.eventName, callback as DomainEventHandler);
  }

  off(event: IDomainEvent, callback?: DomainEventHandler): void {
    const { eventName } = event;
    if (callback === undefined) {
      this.listeners.delete(eventName);
      return;
    }
    if (this.listeners.get(eventName) === callback) {
      this.listeners.delete(eventName);
    }
  }

  /**
   * 订阅一次，触发后自动取消
   * @returns 取消订阅函数
   */
  once<T extends IDomainEvent>(
    event: T,
    callback: DomainEventHandler<T>
  ): () => void {
    const wrapper = ((payload: IDomainEvent) => {
      this.off(event, wrapper as DomainEventHandler);
      callback(payload as T);
    }) as DomainEventHandler;
    this.on(event, wrapper as DomainEventHandler<T>);
    return () => this.off(event, wrapper as DomainEventHandler);
  }

  /** 清除监听器；不传 event 则清空全部 */
  clear(event?: IDomainEvent): void {
    if (event !== undefined) {
      this.listeners.delete(event.eventName);
      return;
    }
    this.listeners.clear();
  }

  /** 返回监听器数量；指定 event 时结果为 0 或 1 */
  listenerCount(event?: IDomainEvent): number {
    if (event !== undefined) {
      return this.listeners.has(event.eventName) ? 1 : 0;
    }
    return this.listeners.size;
  }
}

/** 全局共享的领域事件总线 */
export const eventBus = new EventBus();
