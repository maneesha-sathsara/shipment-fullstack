export interface Shipment {
  id: string;
  senderName: string;
  receiverName: string;
  destination: string;
  status: string;
}

export type ShipmentInput = Omit<Shipment, 'id'>;