export abstract class Account {
  // Usar private impossibilita o acesso a propriedade
  private readonly name: string;
  private readonly accountNumber: number;
  private balance: number = 0;
  private status: boolean = true

  constructor(name: string, accountNumber: number) {
    this.name = name;
    this.accountNumber = accountNumber;
  }

  // Setter
  setBalance = (newBalance: number): void => {
    this.balance = newBalance
  }

  // Getter
  getName = (): string => {
    return this.name
  }

  getBalance = (): number => {
    return this.balance
  }

  deposit = (value: number): void => {
    if (this.validadeStatus()) {
      this.balance += value;
      console.log("Valor depositado")
    }
  }

  withdraw = (value: number): void => {
    if (this.validadeStatus()) {
      if (this.balance < value) {
        console.log("Você não possui saldo suficiente.")
      } else {
        this.balance -= value
      }
    }
  }

  validadeStatus = (): boolean => {
    if (this.status) {
      return this.status
    } else {
      console.log("A conta não está ativa")
      return this.status
    }
  }
}