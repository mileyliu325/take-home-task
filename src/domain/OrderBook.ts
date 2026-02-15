import { Order } from './Order'

export class OrderBook {
  private latestById = new Map<string, Order>()

  ingest(order: Order): void {
    let cid = order.clientOrderId
    if (!cid) cid = `__missing__:${Math.random()}`
    this.latestById.set(cid, order)
  }

  getFinalOrders(): Order[] {
    return Array.from(this.latestById.values())
  }

  static from(orders: Order[]): OrderBook {
    const ob = new OrderBook()
    for (const o of orders) ob.ingest(o)
    return ob
  }
}