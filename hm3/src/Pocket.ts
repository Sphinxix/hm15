
import { CurrencyEnum } from './CurrencyEnum';
import { ICard } from './ICard';

export class Pocket {
  private readonly cards: Map<string, ICard> = new Map();

  public addCard(name: string, card: ICard): void {
    this.cards.set(name, card);
  }

  public removeCard(name: string): boolean {
    return this.cards.delete(name);
  }

  public getCard(name: string): ICard | undefined {
    return this.cards.get(name);
  }

  public getTotalAmount(currency: CurrencyEnum): number {
    let total = 0;

    for (const card of this.cards.values()) {
      total += card.getBalance(currency);
    }

    return total;
  }

  public getAllCards(): ReadonlyMap<string, ICard> {
    return this.cards;
  }
}