export default interface ComponentDTO {
  id: string;
  componentId: string;
  name: string;
  type: string;
  locked: boolean;
  visible: boolean;
  width: number;
  height: number;
  x: number;
  y: number;
}