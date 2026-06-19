function appendValue(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function calculate() {
    try {
        
        document.getElementById("display").value =
            eval(document.getElementById("display").value);
    } catch (error) {
        alert("Invalid Expression");
    }
}

function handleBracket() {
    const display = document.getElementById("display");
    const value = display.value;

    const lastChar = value.slice(-1);

    const open = (value.match(/\(/g) || []).length;
    const close = (value.match(/\)/g) || []).length;

    if (value === "") {
        display.value += "(";
        return;
    }

    if (
        lastChar === "(" ||
        lastChar === "+" ||
        lastChar === "-" ||
        lastChar === "*" ||
        lastChar === "/"
    ) {
        display.value += "(";
        return;
    }

    if (open > close) {
        display.value += ")";
    } else {
        display.value += "(";
    }
}