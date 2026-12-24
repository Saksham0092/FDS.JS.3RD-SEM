console.log("Hello, World!");

//synchronous code
console.log("start");
console.log("middle");
console.log("end");

//asynchronous code
console.log("start");
setTimeout(() => {
    console.log("middle");
}, 2000);
console.log("end");

//execution order
console.log("synchronous code");


setTimeout(() => {
    console.log("macro queue");
    }, 2000);

Promise.resolve().then(() => {
    console.log("micro queue");
});

