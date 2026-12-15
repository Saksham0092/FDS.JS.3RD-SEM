function greet(){
    console.log("hello world")
}
greet()

//calculate the sum of two numbers
function sum(a, b){
    console.log(a + b);
}
sum(5, 10);

//calculate the difference of two numbers
function difference(a, b){
    console.log(a - b);
}
difference(10, 5);

//calculate the product of two numbers
function product(a, b){
    console.log(a * b);
}
product(5, 10);

//calculate the quotient of two numbers
function quotient(a, b){
    console.log(a / b);
}
quotient(10, 5);

//calculate the remainder of two numbers
function remainder(a, b){
    console.log(a % b);
}
remainder(10, 5);

//calculate the power of two numbers
function power(a, b){
    console.log(a ** b);
}   
power(2, 3);

//calculate the square root of a number
function squareRoot(a){
    console.log(Math.sqrt(a));
}
squareRoot(16);

//calculate the absolute value of a number 
function absoluteValue(a){
    console.log(Math.abs(a));
}
absoluteValue(-10);

module.exports = {
    greet,
    sum,
    difference,
    product,
    quotient,
    remainder,
    power,
    squareRoot,
    absoluteValue
};
