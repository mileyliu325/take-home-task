#!/usr/bin/env node
import fs from 'fs'
import path from 'path'
import { OrderBook } from '../domain/OrderBook'
import { sumByTicker, largestByTicker, toCsvLines } from '../domain/Aggregate'

// read from command
const inputFile = process.argv[2]
if (!inputFile) {
  console.error('Usage: npm run cli <input_file>')
  process.exit(1)
}

// read from json file
const inputPath = path.resolve(process.cwd(), inputFile)
if (!fs.existsSync(inputPath)) {
  console.error('File not found:', inputPath)
  process.exit(1)
}

const raw = fs.readFileSync(inputPath, 'utf-8')
const data = JSON.parse(raw)

// remove duplicate
const book = OrderBook.from(data.orders)
const finalOrders = book.getFinalOrders()

// aggregate
const sumResult = sumByTicker(finalOrders)
const largestResult = largestByTicker(finalOrders)

// output
const outDir = path.resolve(process.cwd(), 'out')
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir)

// csv output
const baseName = path.basename(inputFile, path.extname(inputFile))
fs.writeFileSync(path.join(outDir, `${baseName}_sum.csv`), toCsvLines(sumResult).join('\n'))
fs.writeFileSync(path.join(outDir, `${baseName}_largest.csv`), toCsvLines(largestResult).join('\n'))

console.log('✅ Aggregation completed!')
console.log('Sum CSV:', path.join(outDir, `${baseName}_sum.csv`))
console.log('Largest CSV:', path.join(outDir, `${baseName}_largest.csv`))
