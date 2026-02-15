import { describe, it, expect } from "vitest";
import { sumByTicker, largestByTicker } from "../../src/domain/Aggregate";
import { Order } from "../../src/domain/Order";

const orders: Order[] = [
  { eventTime: "2025-11-12T01:24:23", clientOrderId: "1", ticker: "BHP", quantity: 100, filledQuantity: 100 },
  { eventTime: "2025-11-12T01:25:26", clientOrderId: "2", ticker: "BHP", quantity: 100, filledQuantity: 10 },
  { eventTime: "2025-11-12T01:35:44", clientOrderId: "3", ticker: "CBA", quantity: 50, filledQuantity: 50 },
];

describe("Aggregator", () => {
  it("sums filledQuantity by ticker", () => {
    const result = sumByTicker(orders);

    expect(result["BHP"]).toBe(110);
    expect(result["CBA"]).toBe(50);
  });

  it("returns largest fill by ticker", () => {
    const result = largestByTicker(orders);

    expect(result["BHP"]).toBe(100);
    expect(result["CBA"]).toBe(50);
  });
});
