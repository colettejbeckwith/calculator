
let operator;
let leftOperand;
let rightOperand;
const add = "add";
const subtract = "subtract";
const multiply = "multiply";
const divide = "divide";
const equals = "equals";

// const screen = document.getElementById("screen");
// const screenDiv = document.querySelector("#screen");

// screenDiv.textContent = "0";

function addNums(leftOperand, rightOperand) { return leftOperand + rightOperand; }

function subtractNums(leftOperand, rightOperand) { return leftOperand - rightOperand; }

function multiplyNums(leftOperand, rightOperand) { return leftOperand * rightOperand; }

function divideNums(leftOperand, rightOperand) { return leftOperand / rightOperand; }

function operate(operator, leftOperand, rightOperand) {
    switch(operator) {
        case "add":
            return addNums(leftOperand, rightOperand);
        case "subtract":
            return subtractNums(leftOperand, rightOperand);
        case "multiply":
            return multiplyNums(leftOperand, rightOperand);
        case "divide":
            return divideNums(leftOperand, rightOperand);
    }
}

// let result = operate(subtract, 10, 5);
// console.log(result);





