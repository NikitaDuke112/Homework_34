const display = document.getElementById('display');
let currentExpression = '';
let isError = false;

function appendToDisplay(value) {
    if (isError) {
        currentExpression = '';
        isError = false;
    }

    const lastChar = currentExpression.slice(-1);
    const isOperator = (char) => ['+', '-', '*', '/'].includes(char);

    if (isOperator(lastChar) && isOperator(value)) {
        currentExpression = currentExpression.slice(0, -1) + value;
    } else {
        currentExpression += value;
    }

    display.value = currentExpression;
}

function backspace() {
    if (isError) {
        clearDisplay();
        return;
    }
    currentExpression = currentExpression.slice(0, -1);
    display.value = currentExpression;
}

function clearDisplay() {
    currentExpression = '';
    display.value = '';
    isError = false;
}

function calculateResult() {
    if (currentExpression === '') {
        display.value = '0';
        return;
    }

    try {
        if (currentExpression.includes('/0')) {
            throw new Error("Division on Zero");
        }

        let result = eval(currentExpression);

        if (!isFinite(result)) {
            throw new Error("Infinity!!!");
        }

        result = Math.round(result * 10000000) / 10000000;

        display.value = result;
        currentExpression = String(result);
    } catch (e) {
        display.value = 'Помилка: ' + e.message;
        currentExpression = '';
        isError = true;
    }
}