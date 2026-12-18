import type { NormalizedTransaction } from './transaction';

export const demoTransactions: NormalizedTransaction[] = [
  {
    id: 'demo-2025-01-groceries',
    sourceMessageId: 'demo-2025-01-groceries',
    date: new Date('2025-01-15'),
    amount: 84.2,
    currency: 'USD',
    direction: 'debit',
    description: 'Grocery market',
    merchant: 'Fresh Market',
    classification: { category: 'Groceries', confidence: 1, probabilities: { Groceries: 1 }, status: 'accepted', modelVersion: 'demo' },
  },
  {
    id: 'demo-2025-02-salary', sourceMessageId: 'demo-2025-02-salary', date: new Date('2025-02-01'), amount: 3200, currency: 'USD', direction: 'credit', description: 'Monthly salary', classification: { category: 'Income', confidence: 1, probabilities: { Income: 1 }, status: 'accepted', modelVersion: 'demo' },
  },
  {
    id: 'demo-2025-03-transfer', sourceMessageId: 'demo-2025-03-transfer', date: new Date('2025-03-06'), amount: 500, currency: 'USD', direction: 'debit', description: 'Transfer to savings', classification: { category: 'Transfer', confidence: 1, probabilities: { Transfer: 1 }, status: 'accepted', modelVersion: 'demo' },
  },
  {
    id: 'demo-2025-04-dining', sourceMessageId: 'demo-2025-04-dining', date: new Date('2025-04-12'), amount: 42.5, currency: 'EUR', direction: 'debit', description: 'Dinner out', classification: { category: 'Dining', confidence: 1, probabilities: { Dining: 1 }, status: 'accepted', modelVersion: 'demo' },
  },
  {
    id: 'demo-2025-05-refund', sourceMessageId: 'demo-2025-05-refund', date: new Date('2025-05-20'), amount: 18, currency: 'EUR', direction: 'credit', description: 'Returned item', classification: { category: 'Refund', confidence: 1, probabilities: { Refund: 1 }, status: 'accepted', modelVersion: 'demo' },
  },
  {
    id: 'demo-2025-06-transport', sourceMessageId: 'demo-2025-06-transport', date: new Date('2025-06-04'), amount: 29, currency: 'GBP', direction: 'debit', description: 'Train ticket', classification: { category: 'Transport', confidence: 1, probabilities: { Transport: 1 }, status: 'accepted', modelVersion: 'demo' },
  },
  {
    id: 'demo-2025-07-income', sourceMessageId: 'demo-2025-07-income', date: new Date('2025-07-01'), amount: 3200, currency: 'USD', direction: 'credit', description: 'Monthly salary', classification: { category: 'Income', confidence: 1, probabilities: { Income: 1 }, status: 'accepted', modelVersion: 'demo' },
  },
  {
    id: 'demo-2025-08-utilities', sourceMessageId: 'demo-2025-08-utilities', date: new Date('2025-08-18'), amount: 110, currency: 'USD', direction: 'debit', description: 'Electricity bill', classification: { category: 'Utilities', confidence: 1, probabilities: { Utilities: 1 }, status: 'accepted', modelVersion: 'demo' },
  },
  {
    id: 'demo-2025-09-transfer', sourceMessageId: 'demo-2025-09-transfer', date: new Date('2025-09-10'), amount: 250, currency: 'GBP', direction: 'credit', description: 'Transfer from savings', classification: { category: 'Transfer', confidence: 1, probabilities: { Transfer: 1 }, status: 'accepted', modelVersion: 'demo' },
  },
  {
    id: 'demo-2025-10-healthcare', sourceMessageId: 'demo-2025-10-healthcare', date: new Date('2025-10-22'), amount: 65, currency: 'EUR', direction: 'debit', description: 'Pharmacy', classification: { category: 'Healthcare', confidence: 1, probabilities: { Healthcare: 1 }, status: 'accepted', modelVersion: 'demo' },
  },
  {
    id: 'demo-2025-11-shopping', sourceMessageId: 'demo-2025-11-shopping', date: new Date('2025-11-25'), amount: 145, currency: 'USD', direction: 'debit', description: 'Winter clothes', classification: { category: 'Shopping', confidence: 1, probabilities: { Shopping: 1 }, status: 'accepted', modelVersion: 'demo' },
  },
  {
    id: 'demo-2025-12-bonus', sourceMessageId: 'demo-2025-12-bonus', date: new Date('2025-12-20'), amount: 750, currency: 'USD', direction: 'credit', description: 'Year-end bonus', classification: { category: 'Income', confidence: 1, probabilities: { Income: 1 }, status: 'accepted', modelVersion: 'demo' },
  },
];
