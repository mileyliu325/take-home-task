import { describe, it, expect } from "vitest";
import { OrderBook } from "../../src/domain/OrderBook";

describe("OrderBook", () => {
  it("keeps only the latest event per clientOrderId", () => {
    const book = new OrderBook();

    book.ingest({
      clientOrderId: "aaaa",
      ticker: "BHP",
      quantity: 100,
      filledQuantity: 50,
      eventTime: "20251112-01:24:23:101",
    });

    book.ingest({
      clientOrderId: "aaaa",
      ticker: "BHP",
      quantity: 100,
      filledQuantity: 100,
      eventTime: "20251112-01:25:26:448",
    });

    const finalOrders = book.getFinalOrders();

    expect(finalOrders.length).toBe(1);
    expect(finalOrders[0].filledQuantity).toBe(100);
  });
});
