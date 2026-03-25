// function createNewSum(n) {
//     return () => {
//         console.log(10 * n);
        
//     }
// }

// const calc = createNewSum(2);

// calc();

//////////////////////////////////////////////////////////////////////

// function createNewNumber(n) {
//     return (num) => {
//         return n + num
//     };
// }

// const addFive = createNewNumber(5);

// console.log(addFive(10));

//////////////////////////////////////////////////////////////////////

// function createUrl(domain) {
//     return (url) => {
//         return `https://${url}.${domain}`;
//     };
// }

// const comUrl = createUrl("com");
// const uaUrl = createUrl("ua");

// console.log(comUrl("google"));
// console.log(comUrl("fb"));

// console.log(uaUrl("google"));
// console.log(uaUrl("fb"));

//////////////////////////////////////////////////////////////////////

// function hello() {
//     console.log("Hello, ", this);
// }

// hello();

// const user = {
//     name: "Ivan",
//     city: "Odessa",
//     sayHello: hello
// };

// // const user = {
// //     name: "Ivan",
// //     city: "Odessa",
// //     sayHello: () => { console.log("Hello, ", this); } // ВАЖЛИВО: Поверне посилання на Window
// // };

// user.sayHello();

//////////////////////////////////////////////////////////////////////

// function abc() {
//     console.log("В функції: ");
    
//     console.log(this);
// }

// abc();

// document.querySelector("p[id='hello']").addEventListener("click", abc);

//////////////////////////////////////////////////////////////////////

// function changeColor() {
//     console.log(this);
//     this.style.background = "green";
// }

// document.querySelector(".helloDiv").addEventListener("click", changeColor);

//////////////////////////////////////////////////////////////////////

// function changeColor() {
//     console.log(this);
//     this.style.background = "green";
// }

// let user = document.querySelectorAll("div");

// user.forEach((element) => {
//     element.onclick = changeColor;
// });

//////////////////////////////////////////////////////////////////////

// const showList = () => {
//     console.log(this);
// };

// showList();

// const list = {
//     names: ["Ivan", "Ann"],
//     showList: showList
// };

// list.showList();

//////////////////////////////////////////////////////////////////////

// function hello() {
//     console.log(this);
// };

// const user = {
//     name: "Ivan",
//     age: 30,
//     testKey: "testValue",
//     hello: hello,
//     sayHelloWindow: hello.bind(window),
//     info: function(city) {
//         console.log(`Name is ${this.name}`);
//         console.log(`Name is ${this.age}`);
//         console.log(`City is ${city}`);
//     }
// };

// user.hello();
// user.sayHelloWindow();
// user.info("Kyiv");

// const Ann = {
//     name: "Anna",
//     age: 23,
// };

// const Petya = {
//     name: "Petya",
//     age: 45,
// }

// user.info.bind(Ann)("Zhytomyr");

// const petyaInfo = user.info.bind(Petya, "Odessa");
// petyaInfo();

//////////////////////////////////////////////////////////////////////

// const userInfo = {
//     name: "name",
//     age: 98,
    // logInfo: function(job) {
    //     console.group(`${name} info:`);
    //     console.log(`Name is: ${this.name}`);
    //     console.log(`Age is: ${this.age}`);
    //     console.log(`job is: ${job}`);
    //     console.groupEnd();
    // }
// };

// const Vano = {
//     name: "Ivan",
//     age: 45
// }

// userInfo.logInfo.call(Vano, "developer");

//////////////////////////////////////////////////////////////////////

// const showUserInfo = {
//     name: name,
//     age: 87,
//     logInfo: function(job, city) {
//         console.group(`${name} info:`);
//         console.log(`Name is: ${this.name}`);
//         console.log(`Age is: ${this.age}`);
//         console.log(`job is: ${job}`);
//         console.log(`CIty is: ${city}`);
//         console.groupEnd();
//     }
// };

// const Vano = {
//     name: "Ivan",
//     age: 45
// }

// showUserInfo.logInfo.apply(Vano, "developer", "Lviv");

//////////////////////////////////////////////////////////////////////

// const msg = function(name, stars) {
//     console.log(`${name}, Weclome to ${this.hotel}, stars ${stars}`);
// }

// const Bukovel = { hotel: "Bukovel"};
// const Turist = { hotel: "Turist" };

// msg.call(Bukovel, "Ivan", 5);
// msg.call(Turist, "Ivan", 3);

// msg.apply(Bukovel, ["Ivan", 5]);
// msg.apply(Turist, ["Ivan", 3]);

// msg.bind(Bukovel, "Ivan", 5)();
// msg.bind(Turist, "Ivan", 3)();

//////////////////////////////////////////////////////////////////////

// const cart = {
//     showItems() {
//         console.log("В корзині: " + this.items);
//     }
// };

// const woman = {
//     items: ["Сукня, туфлі"],
// };

// const men = {
//     items: "Костюм, рубашка",
// };

// const child = {
//     items: "майка, шорти",
// };


// const showWomanItems = cart.showItems.bind(woman);
// const showMenItems = cart.showItems.bind(men);
// const showChildItems = cart.showItems.bind(child);

// const womBtn = document.querySelector("#wom");
// const manBtn = document.querySelector("#man");
// const kidBtn = document.querySelector("#kid");


// womBtn.addEventListener("click", showWomanItems);
// manBtn.addEventListener("click", showMenItems);
// kidBtn.addEventListener("click", showChildItems);

//////////////////////////////////////////////////////////////////////

// const infoCar = {
//     name: "BMW",
//     model: "M7",
//     color: "white",
//     showInfo: function() {
//         console.log(`Car ${this.name}. Model: ${this.model}. Color: ${this.color}.`);
//     }
// };

// const car2 = {
//     name: "Opel",
//     model: "XXX",
//     color: "red",
// }

// infoCar.showInfo.apply(car2); 