"use strict";

/* Создай объект:
let user = { name: "John", age: 30 };
Сделай так, чтобы age: НЕ перечислялось в цикле for...in, но его можно было менять

Проверка:
for (let key in user) console.log(key);
// должно вывести только "name"
user.age = 35;
console.log(user.age); // 35 */

let user = { name: "John", age: 30 };
console.log(Object.getOwnPropertyDescriptors(user)); // посмотрела все дискрипторы ВСЕХ свойств как задаются по умолчанию
Object.defineProperty(user, "age", { enumerable: false });
for (let key in user) console.log(key);
user.age = 35;
console.log(user.age);
console.log(Object.getOwnPropertyDescriptors(user));

/* Только для чтения
Сделай свойство pi у объекта math:
let math = {};
со значением 3.14, так чтобы:
его нельзя было изменить
его нельзя было удалить
но оно перечислялось в цикле */

let math = {};
Object.defineProperty(math, "pi", {
  value: 3.14,
  enumerable: true,
}); // если добавляем свойство через defineProperty дискрипторы по умолчанию false

console.log(Object.getOwnPropertyDescriptors(math));
console.log(Object.keys(math));
//math.pi = 1; // ниего не поменялось в use strict ошибка
console.log(math.pi);
// delete math.pi; // ничего не удалилось в use strict ошибка
console.log(math);

/* Задача 3. Запретить изменение флагов
Создай свойство secret:
let obj = {};
чтобы:
оно было value: "hidden"
его нельзя было удалить
его нельзя было сделать enumerable или writable
но можно было изменить value программно через defineProperty */

let obj = {};
Object.defineProperty(obj, "secret", { value: "hidden" });
console.log(Object.getOwnPropertyDescriptors(obj)); // по умолчанию все false
// obj.secret = "NOT secret"; // ничего не удалилось в use strict ошибка
console.log(obj);

/* Задача 4. Поймай ошибку Что произойдёт? И почему? */

let obj2 = {};
Object.defineProperty(obj2, "x", {
  value: 1,
  writable: false,
  configurable: false,
});

/* Object.defineProperty(obj2, "x", {
  writable: true,
}); 
 */
// будет ошибка так как уже задали configurable: false, типа менять конфигурацию нельзя

/* fullName с проверкой
Сделай объект:
let user = {
  firstName: "John",
  lastName: "Smith"
};

Добавь accessor fullName, который:
читает: "John Smith"
задаёт: "Alice Cooper" → меняет оба свойства
если передано не два слова — выбрасывает alert "Неверный формат" */

let user2 = {
  firstName: "John",
  lastName: "Smith",
};

Object.defineProperty(user2, "fullName", {
  get() {
    return `${this.firstName} ${this.lastName}`;
  },
  set(value) {
    let arr = value.split(" ");
    if (arr.length !== 2) {
      console.log("неправильный формат");
    } else {
      this.firstName = arr[0];
      this.lastName = arr[1];
    }
  },
});

user2.fullName = "Litfullina Rufina";
console.log(user2.fullName);

/* Геттер на лету. Создай объект rect со свойствами:
width: 5
height: 10
Добавь геттер area, который каждый раз вычисляет площадь (width * height).
Проверка:
console.log(rect.area); // 50
rect.width = 7;
console.log(rect.area); // 70
 */

const rect = { width: 5, height: 10 };
Object.defineProperty(rect, "area", {
  get() {
    return this.width * this.height;
  },
});

console.log(rect.area); // 50
rect.width = 7;
console.log(rect.area); // 70

/* Сеттер с условием
Создай объект:
let user = {};
Сделай accessor age, чтобы:
age можно было задать только числом
число должно быть от 1 до 120
иначе — alert и значение не меняется */
let user3 = {};
Object.defineProperty(user3, "age", {
  set(value) {
    if (value >= 1 && value <= 120) {
      this._age = value;
    } else {
      console.log("Чет не то с возрастом");
      return;
    }
  },
  get() {
    return this._age;
  },
});

user3.age = 18;
console.log(user3.age);
user3.age = 1000;

/* Создай объект, у которого есть аксессоры:
let user = {
  get login() { ... },
  set login(value) { ... }
}
Требования:
«реальное» значение хранится в _login
минимальная длина логина: 3 символа
если меньше — alert и запись отклоняется */

let user4 = {
  get login() {
    return this._login;
  },
  set login(value) {
    if (value.length <= 3) {
      console.log("пароль слишком короткий");
      return;
    } else {
      this._login = value;
    }
  },
};

user4.login = "qw";
user4.login = "qwerty";
console.log(user4.login);

let person = {
  _surname: "Smith",
  get surname() {
    return this._surname.toUpperCase();
  },
};

let clone = { ...person }; //оператор расширения не копирует геттер — он вызывает его и сохраняет значение
/* {_surname: "Smith",
surname: "SMITH"} */

console.log(clone.surname);
console.log(Object.getOwnPropertyDescriptors(clone));

/* Склонируй объект:

let obj = {
  get x() { return 10; },
  y: 20
};
так, чтобы:
у нового объекта тоже был геттер x
у свойства y сохранились флаги
Используй Object.getOwnPropertyDescriptors. */

let obj3 = {
  get x() {
    return 10;
  },
  y: 20,
};

let clone3 = Object.defineProperties(
  {},
  Object.getOwnPropertyDescriptors(obj3)
);

console.log(Object.getOwnPropertyDescriptors(clone3));


