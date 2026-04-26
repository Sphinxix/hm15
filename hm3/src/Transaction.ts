
import { v4 as uuidv4 } from 'uuid';
import { CurrencyEnum } from './CurrencyEnum';

export class Transaction {
  public readonly id: string;
  public readonly amount: number;
  public readonly currency: CurrencyEnum;

  public constructor(amount: number, currency: CurrencyEnum) {
    this.id = uuidv4();
    this.amount = amount;
    this.currency = currency;
  }
}