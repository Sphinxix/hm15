
import { Card } from './Card';
import { CurrencyEnum } from './CurrencyEnum';
import { Transaction } from './Transaction';

import { BonusCard } from './BonusCard';
import { Pocket } from './Pocket';


const regularCard = new Card();
const bonusCard = new BonusCard();

// Обычная карта
const transaction1Id = regularCard.addTransaction(CurrencyEnum.UAH, 1000);
regularCard.addTransaction(CurrencyEnum.USD, 50);

// бонусная карта
const transaction2Id = bonusCard.addTransaction(CurrencyEnum.UAH, 500);
bonusCard.addTransaction(new Transaction(100, CurrencyEnum.USD));

console.log('Regular card transaction id:', transaction1Id);
console.log('Bonus card transaction id:', transaction2Id);

console.log('Regular card UAH balance:', regularCard.getBalance(CurrencyEnum.UAH));
console.log('Regular card USD balance:', regularCard.getBalance(CurrencyEnum.USD));

console.log('Bonus card UAH balance:', bonusCard.getBalance(CurrencyEnum.UAH));
console.log('Bonus card USD balance:', bonusCard.getBalance(CurrencyEnum.USD));

console.log('Bonus card transactions:');
console.log(bonusCard.getAllTransactions());

const pocket = new Pocket();

pocket.addCard('main', regularCard);
pocket.addCard('bonus', bonusCard);

console.log('Pocket total UAH:', pocket.getTotalAmount(CurrencyEnum.UAH));
console.log('Pocket total USD:', pocket.getTotalAmount(CurrencyEnum.USD));

const mainCard = pocket.getCard('main');
console.log('Main card from pocket:', mainCard?.getAllTransactions());

const removed = pocket.removeCard('main');
console.log('Main card removed:', removed);

console.log('Pocket total UAH after remove:', pocket.getTotalAmount(CurrencyEnum.UAH));
console.log('Pocket total USD after remove:', pocket.getTotalAmount(CurrencyEnum.USD));