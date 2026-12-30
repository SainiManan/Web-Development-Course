//Factorial of a number

const Factorial = (element) => {
    if (element < 0) return undefined;
    let result = 1;
    while (element > 1) {
        result *= element;
        element--;
    }
    return result;
}

console.log(Factorial(12))