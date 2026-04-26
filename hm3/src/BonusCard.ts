
import { CurrencyEnum } from './CurrencyEnum';
import { ICard } from './ICard';
import { Transaction } from './Transaction';

export class BonusCard implements ICard {
  private readonly transactions: Transaction[] = [];

  public addTransaction(transaction: Transaction): string;
  public addTransaction(currency: CurrencyEnum, amount: number): string;
  public addTransaction(
    transactionOrCurrency: Transaction | CurrencyEnum,
    amount?: number,
  ): string {
    let transaction: Transaction;

    if (transactionOrCurrency instanceof Transaction) {
      transaction = transactionOrCurrency;
    } else {
      if (amount === undefined) {
        throw new Error('Amount is required');
      }

      transaction = new Transaction(amount, transactionOrCurrency);
    }

    this.transactions.push(transaction);

    const bonusAmount = transaction.amount * 0.1;
    const bonusTransaction = new Transaction(bonusAmount, transaction.currency);

    this.transactions.push(bonusTransaction);

    return transaction.id;
  }

  public getTransaction(id: string): Transaction | undefined {
    return this.transactions.find((transaction) => transaction.id === id);
  }

  public getBalance(currency: CurrencyEnum): number {
    return this.transactions
      .filter((transaction) => transaction.currency === currency)
      .reduce((sum, transaction) => sum + transaction.amount, 0);
  }

  public getAllTransactions(): Transaction[] {
    return [...this.transactions];
  }
}