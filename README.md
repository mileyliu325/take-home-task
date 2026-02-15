
# Order Aggregator

A minimal TypeScript application that parses a JSON file of orders, aggregates filled quantities by ticker, and outputs CSV files.

# Features

- Parses JSON order data.

- Aggregates filledQuantity by ticker (sum and largest).

- Handles multiple updates for the same clientOrderId by keeping the latest record.

- Outputs results to CSV files in the Out/ folder.

- Simple CLI usage, no database or external services required.

- Fully typed with TypeScript and structured for easy extension.

# Project Structure
```sql
Catalyst/
├─ src/
│  ├─ cli/
│  │  └─ index.ts            # CLI entrypoint
│  ├─ domain/
│  │  ├─ Order.ts            # Order type definition
│  │  ├─ OrderBook.ts        # Deduplication & latest order logic
│  │  └─ Aggregate.ts        # Aggregation functions
├─ data/
│  └─ single.json             # Example input JSON
├─ tests/
│  └─ domain/
│  │  ├─ Aggregator.test.ts       # Aggregator test
│  │  ├─ OrderBook.test.ts        # OrderBook test
├─ out/                       # CSV output folder
├─ package.json
├─ tsconfig.json

```
# Installation

Clone the repository and install dependencies:
```
npm install
```

# Build

Compile TypeScript to JavaScript:

```
npm run build
```

Compiled files are generated in dist/.

# Usage

Run the CLI on a JSON file:
```
npm run cli data/single.json
```

Generates two CSV files in the Out/ folder:

- <input_file>_sum.csv – total filledQuantity per ticker.

- <input_file>_largest.csv – largest filledQuantity per ticker.

Example for single.json:
```
Out/single_sum.csv:
BHP AU Equity,110

Out/single_largest.csv:
BHP AU Equity,100
```
# Testing

Unit tests are written with Vitest
:
```
npm run test
```

Tests cover aggregation logic and edge cases.

# Notes

- Orders with the same clientOrderId are deduplicated; only the latest entry is used for aggregation.

- The project is structured to easily extend to additional aggregation metrics or output formats.

- CLI is cross-platform and requires only Node.js.