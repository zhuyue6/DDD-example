export default interface IDomainEvent {
  /** 事件名称（默认取类名） */
  readonly eventName: string;
}