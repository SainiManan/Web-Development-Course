/* Faulty calculator with on-page UI

1. Takes two numbers and an operator from the page
2. Performs wrong operations 10% of the times:
   + ---> -
   * ---> +
   - ---> /
   / ---> **
*/                           

const faultyOps = {
    "+": (a, b) => a - b,
    "*": (a, b) => a + b,
    "-": (a, b) => a / b,
    "/": (a, b) => a ** b,
};

const normalOps = {
    "+": (a, b) => a + b,
    "-": (a, b) => a - b,
    "*": (a, b) => a * b,
    "/": (a, b) => a / b,
};

document.getElementById("calculate").addEventListener("click", () => {
    const first = document.getElementById("first");
    const operator = document.getElementById("operator");
    const second = document.getElementById("second");
    const result = document.getElementById("result");

    const a = Number(first.value);
    const c = operator.value.trim();
    const b = Number(second.value);

    if (first.value === "" || second.value === "") {
        result.textContent = "Enter both numbers";
        return;
    }

    if (!(c in normalOps)) {
        result.textContent = "Enter a valid operator +, -, /, *";
        return;
    }

    const random = Math.random();
    console.log(random);

    const ops = random <= 0.1 ? faultyOps : normalOps;
    result.textContent = `The result is ${ops[c](a, b)}`;
});
