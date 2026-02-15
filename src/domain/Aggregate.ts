import { Order } from './Order'

export type SumByTicker = Record<string, number>
export type LargestByTicker = Record<string, number>

export const sumByTicker = (orders: Order[]): SumByTicker => {
  const sums: Record<string, number> = {}
  for (const order of orders) {
    if (!order.ticker) continue
    sums[order.ticker] = (sums[order.ticker] ?? 0) + (order.filledQuantity ?? 0)
  }
  return sums
}

export const largestByTicker = (orders: Order[]): LargestByTicker => {
  const largest: Record<string, number> = {}
  for (const order of orders) {
    if (!order.ticker) continue
    largest[order.ticker] = Math.max(largest[order.ticker] ?? 0, order.filledQuantity ?? 0)
  }
  return largest
}

export const toCsvLines = (mapping: Record<string, number>): string[] => {
  return Object.entries(mapping)
    .filter(([, value]) => value > 0)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([ticker, value]) => `${ticker},${value}`)
}
