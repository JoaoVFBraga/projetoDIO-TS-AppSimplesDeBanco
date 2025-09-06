import { Account } from "./Account"

export class CompanyAccount extends Account {
  constructor(name: string, accountNumber: number) {
    super(name, accountNumber)
  }

  getLoan = (value: number): void => {
    if (this.validadeStatus()) {
      this.setBalance(this.getBalance() + value)
    }
  }
}
