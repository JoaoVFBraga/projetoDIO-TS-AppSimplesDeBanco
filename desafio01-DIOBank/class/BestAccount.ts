import { Account } from "./Account"

export class BestAccount extends Account {

  constructor(name: string, accountNumber: number) {
    super(name, accountNumber)
  }

  bonusDeposit = (value: number): void => {
    if (this.validadeStatus()) {
      this.setBalance(this.getBalance() + value + 10)
    }
  }
}