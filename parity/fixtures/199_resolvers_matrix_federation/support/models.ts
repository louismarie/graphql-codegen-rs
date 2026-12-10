export interface ShipmentEntity {
  id: string;
  productSku: string;
  zone: "NORTH" | "SOUTH" | "EAST" | "WEST";
}
