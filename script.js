class MobileShop {
  constructor() {
    this.mobiles = [];
  }

  addMobile(mobile) {
    if (Array.isArray(mobile)) {
      this.mobiles.push(...mobile);
      return;
    }
    this.mobiles.push(mobile);
  }
  listMobile() {
    this.mobiles.forEach((mob, index) => {
      console.log(
        `${index + 1}) ${mob.name} - ${mob.model} - ${mob.color} - ${mob.price}`
      );
    });
  }
}

class Mobile {
  constructor(name, model, color, price) {
    this.name = name;
    this.model = model;
    this.color = color;
    this.price = price;
    this.sims = [];
  }
  insertSim(sim) {
    if (this.sims.length === 2) {
      console.log("You had already two sims installed");
      return;
    }
    this.sims.push(sim);
  }
}

class Sim {
  constructor(brand, balance) {
    this.brand = brand;
    if (balance <= 0) {
      console.log("not a sufficinet value");
      return;
    }
    this.balance = balance;
  }
}

let DrMobile = new MobileShop();
let samsung = new Mobile("Samsung", "Ultra 24", "Black", 120000);
// let samsung1 = new Mobile("Samsung", "Ultra 23", "Black", 100000);
// let samsung2 = new Mobile("Samsung", "Ultra 22", "Black", 90000);

let sim = new Sim("Airtel", 499);
samsung.insertSim(sim);
DrMobile.addMobile(samsung);
DrMobile.listMobile();
