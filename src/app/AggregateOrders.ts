import { Order } from '../domain/Order'
import { OrderBook } from '../domain/OrderBook'
import { largestByTicker, sumByTicker } from '../domain/Aggregate'
export class OrderAggregator {
  aggregateFromOrders(orders: Order[]): {
    sums: Record<string, number>
    largest: Record<string, number>
  } {
    const ob = OrderBook.from(orders)
    const finalOrders = ob.getFinalOrders()
    const sums = sumByTicker(finalOrders)
    const largest = largestByTicker(finalOrders)
    return { sums, largest }
  }
}