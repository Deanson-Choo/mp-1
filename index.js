let one = document.getElementById("one");
let two = document.getElementById("two");
let output = document.getElementById("output");

function checkNegative(result) {
    if (result < 0) {
        output.style.color = "red"
    }
    else {
        output.style.color = "black"
    }
}

function doAdd() {
    let result = String(Number(one.value) + Number(two.value))
    checkNegative(result)
    output.innerHTML = result;
}

function doSub() {
    let result = String(Number(one.value) - Number(two.value))
    checkNegative(result)
    output.innerHTML = result;
}

function doMultiply() {
    let result = String(Number(one.value) * Number(two.value))
    checkNegative(result)
    output.innerHTML = result;
}

function doDivide() {
    let result = String(Number(one.value) / Number(two.value))
    checkNegative(result)
    output.innerHTML = result;
}

function doClear() {
    one.value = "";
    two.value = "";
    output.innerHTML = "";
}

function doPower() {
    let product = 1
    for (let i = 0; i < Number(two.value); i++) {
        product *= Number(one.value)
    }
    checkNegative(product)
    output.innerHTML = String(product);
}