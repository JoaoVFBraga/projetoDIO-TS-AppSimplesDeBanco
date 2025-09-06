import { CompanyAccount } from "./class/CompanyAccount"
import { PeopleAccount } from "./class/PeopleAccount"
import { BestAccount } from "./class/BestAccount"

const conta1: PeopleAccount = new PeopleAccount(1, "João", 10);
console.log(conta1);
conta1.deposit(10);
conta1.withdraw(5);
conta1.getBalance();
console.log(conta1);

const conta2: CompanyAccount = new CompanyAccount("DIO", 11);
console.log(conta2);
conta2.deposit(10);
conta2.withdraw(5);
conta2.getLoan(10);
conta2.getBalance();
console.log(conta2);

const conta3: BestAccount = new BestAccount("Braga", 12);
console.log(conta3);
conta3.deposit(10);
conta3.withdraw(5);
conta3.bonusDeposit(100)
conta3.getBalance();
console.log(conta3);


