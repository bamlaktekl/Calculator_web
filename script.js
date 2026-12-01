
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

// Calculator state
let firstNumber;
let operator;
let secondNumber;
let newNumber = true;

function operate(operator, a, b) {
    if (operator === "+") {
        return add(a, b);
    } else if (operator === "-") {
        return subtract(a, b);
    } else if (operator === "*") {
        return multiply(a, b);
    } else if (operator === "/") {
        return divide(a, b);
    }
}

// Select HTML elements
const buttons = document.querySelectorAll("button");
const display = document.querySelector("#display");

// Reset calculator
function clearCalculator() {
    display.textContent = "0";
    firstNumber = undefined;
    secondNumber = undefined;
    operator = undefined;
    newNumber = true;
}

// Calculate result
function calculate() {
    secondNumber = Number(display.textContent);

    if (operator === "/" && secondNumber === 0) {
        clearCalculator();
        display.textContent = "Cannot divide by 0";
        return false;
    }

    let result = operate(operator, firstNumber, secondNumber);

    if (!Number.isFinite(result)) {
        clearCalculator();
        display.textContent = "Error";
        return false;
    }

    display.textContent = Number(result.toPrecision(10));
    return true;
}

// Handle button clicks
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        // Number buttons
        if (button.classList.contains("number")) {
            if (newNumber || display.textContent === "0") {
                display.textContent = value;
                newNumber = false;
            } else {
                display.textContent += value;
            }
        }

        // Operator buttons
        else if (button.classList.contains("operator")) {
            if (!Number.isFinite(Number(display.textContent))) {
                return;
            }

            if (operator && !newNumber) {
                if (!calculate()) return;
            }

            firstNumber = Number(display.textContent);
            operator = button.dataset.value;
            newNumber = true;
        }

        // Equals button
        else if (button.id === "equals") {
            if (operator && !newNumber) {
                if (calculate()) {
                    firstNumber = Number(display.textContent);
                    operator = undefined;
                    newNumber = true;
                }
            }
        }

        // Clear button
        else if (button.id === "clear") {
            clearCalculator();
        }

        // Delete button
        else if (button.id === "delete") {
            if (!newNumber) {
                display.textContent =
                    display.textContent.slice(0, -1) || "0";
            }
        }

        // Decimal button
        else if (button.id === "decimal") {
            if (newNumber) {
                display.textContent = "0.";
                newNumber = false;
            } else if (!display.textContent.includes(".")) {
                display.textContent += ".";
            }
        }
    });
});
