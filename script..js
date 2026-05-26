// ===============================
// String Manipulation Functions
// ===============================

// Reverse a String
function reverseString(str) {
    return str.split("").reverse().join("");
}

console.log(reverseString("hello")); 
// Output: "olleh"


// Count Characters
function countCharacters(str) {
    return str.length;
}

console.log(countCharacters("JavaScript"));
// Output: 10


// Capitalize Words
function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

console.log(capitalizeWords("javascript is fun"));
// Output: "Javascript Is Fun"


// ===============================
// Array Functions
// ===============================

// Find Maximum
function findMaximum(arr) {
    return Math.max(...arr);
}

console.log(findMaximum([3, 7, 2, 9, 5]));
// Output: 9


// Find Minimum
function findMinimum(arr) {
    return Math.min(...arr);
}

console.log(findMinimum([3, 7, 2, 9, 5]));
// Output: 2


// Sum of Array
function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}

console.log(sumArray([1, 2, 3, 4, 5]));
// Output: 15


// Filter Array
function filterArray(arr, condition) {
    return arr.filter(condition);
}

console.log(filterArray([1, 2, 3, 4, 5, 6], num => num % 2 === 0));
// Output: [2, 4, 6]


// ===============================
// Mathematical Functions
// ===============================

// Factorial
function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    }

    let result = 1;

    for (let i = 2; i <= n; i++) {
        result *= i;
    }

    return result;
}

console.log(factorial(5));
// Output: 120


// Prime Number Check
function isPrime(num) {
    if (num <= 1) {
        return false;
    }

    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            return false;
        }
    }

    return true;
}

console.log(isPrime(7));
// Output: true

console.log(isPrime(10));
// Output: false


// Fibonacci Sequence
function fibonacciSequence(terms) {
    let sequence = [];

    if (terms >= 1) {
        sequence.push(0);
    }

    if (terms >= 2) {
        sequence.push(1);
    }

    for (let i = 2; i < terms; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }

    return sequence;
}

console.log(fibonacciSequence(10));
// Output: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]