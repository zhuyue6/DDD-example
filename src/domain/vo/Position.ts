export type Coordinate = [number, number];

/**
 * 位置信息类, 处理组件实体的中心位置
 */
export default class Position {
  private x: number;
  private y: number;
  /**
   * 构造函数
   * @param x 水平位置
   * @param y 垂直位置
   */
  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
  /**
   * 获取坐标
   * @returns Coordinate
   */
  getCoordinate(): Coordinate {
    return [this.x, this.y];
  }
  getX(): number {
    return this.x;
  }
  getY(): number {
    return this.y;
  }
}