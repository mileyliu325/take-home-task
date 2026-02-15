export interface Order {
  eventTime?: string;
  clientOrderId: string;
  ticker?: string;
  quantity?: number;
  filledQuantity?: number;
}