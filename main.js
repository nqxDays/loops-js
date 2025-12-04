function min(a, b) {
    return a < b ? a : b;
}

console.log(min(5, 2));

function power(num, degree) {
    return num ** degree;
}

console.log(power(2, 4));

function calc(a, b, znak) {
    if (znak === '+') return a + b;
    if (znak === '-') return a - b;
    if (znak === '*') return a * b;
    if (znak === '/') return b !== 0 ? a / b : "Ділення на 0";
    return "Невідомий знак";
}

console.log(calc(10, 5, "*"));

function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

console.log(isPrime(13)); 
console.log(isPrime(10));


function multiplicationTable(num) {
    for (let i = 1; i <= 10; i++) {
        console.log(`${num} * ${i} = ${num * i}`);
    }
    console.log("--------------"); // роздільник
}

for (let n = 2; n <= 9; n++) {
    console.log(`Таблиця множення для ${n}`);
    multiplicationTable(n);
}

