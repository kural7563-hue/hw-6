//
/*
let me = {
    name: "Курал",
    age: 14,
    city: "Ош",
    hobbies: ["Футбол", "Игры", "Программирование"],
    school: {
        name: "Школа №38",
        class: "8 класс"
    }
};

for (let key in me) {
    console.log(key, me[key]);
}

console.log(me.school.name);
*/


//
/*
let car = {
    brand: "BMW",
    speed: 0,

    accelerate() {
        this.speed += 10;
    },

    brake() {
        this.speed = Math.max(0, this.speed - 10);
    },

    info() {
        console.log(this.brand, this.speed);
    }
};

car.accelerate();
car.accelerate();
car.brake();
car.info();
*/


//
/*
let account = {
    balance: 1000,

    deposit(sum) {
        this.balance += sum;
    },

    withdraw(sum) {
        if (sum > this.balance) {
            console.log("Недостаточно средств");
        } else {
            this.balance -= sum;
        }
    },

    show() {
        console.log(this.balance);
    }
};

account.deposit(500);
account.withdraw(200);
account.show();
*/


//
/*
let rect = {
    width: 10,
    height: 5,

    area() {
        return this.width * this.height;
    },

    perimeter() {
        return 2 * (this.width + this.height);
    }
};

console.log(rect.area());
console.log(rect.perimeter());
*/
//

let hero = {
    name: "Warrior",
    damage: 20,
    superUsed: false,

    hit() {
        console.log("Обычный удар:", this.damage);
    },

    superHit() {
        if (!this.superUsed) {
            console.log("Супер удар:", this.damage * 2);
            this.superUsed = true;
        } else {
            console.log("Суперудар уже использован!");
        }
    }
};

hero.hit();
hero.superHit();
hero.superHit();