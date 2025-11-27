let poweredOn = true;

let leftOperandAssigned = false;
let rightOperandAssigned = false;
let operatorAssigned = false;

let currentOperand;
let totalPhrase;

let leftOperand;
let rightOperand;
let operator;
let equationTotal;

const add = "add";
const subtract = "subtract";
const multiply = "multiply";
const divide = "divide";
const equals = "equals";

const zero = "0";
const one = "1";
const two = "2";
const three = "3";
const four = "4";
const five = "5";
const six = "6"
const seven = "7";
const eight = "8";
const nine = "9";

const screenDiv = document.querySelector("#screen-text");
const screenElement = document.getElementById("screen");

const powerButton = document.getElementById('power');
const clearButton = document.getElementById('clear');
const deleteButton = document.getElementById('del');

const negativeButton = document.getElementById('negative');
// const decimalButton = document.getElementById('decimal');

const additionButton = document.getElementById(add);
const subtractionButton = document.getElementById(subtract);
const multiplicationButton = document.getElementById(multiply);
const divisionButton = document.getElementById(divide);
const equalsButton = document.getElementById(equals);

const zeroButton = document.getElementById(zero);
const oneButton = document.getElementById(one);
const twoButton = document.getElementById(two);
const threeButton = document.getElementById(three);
const fourButton = document.getElementById(four);
const fiveButton = document.getElementById(five);
const sixButton = document.getElementById(six);
const sevenButton = document.getElementById(seven);
const eightButton = document.getElementById(eight);
const nineButton = document.getElementById(nine);

runCalculator();


// arithmetic functions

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

function addNums(leftOperand, rightOperand) { return leftOperand + rightOperand; }

function subtractNums(leftOperand, rightOperand) { return leftOperand - rightOperand; }

function multiplyNums(leftOperand, rightOperand) { return leftOperand * rightOperand; }

function divideNums(leftOperand, rightOperand) { return leftOperand / rightOperand; }



// clear button
function clear() {
    currentOperand = zero;
    totalPhrase = zero;
    leftOperand = 0;
    rightOperand = 0;
    operator = "";
    equationTotal = 0;

    rightOperandAssigned = false;
    leftOperandAssigned = false;
    operatorAssigned = false;

    if (poweredOn == true) {
        screenDiv.innerHTML = zero;
    }
}

// power button
function power() {
    if (poweredOn == true) {
        clear();
        screenDiv.innerHTML = "";
        screenElement.style.backgroundColor = "gray";
        screenElement.style.boxShadow = "none";
        screenElement.style.border = "2px solid gray";
        poweredOn = false;
    } else if (poweredOn == false) {
        clear();
        screenDiv.innerHTML = "0"
        screenElement.style.boxShadow = "";
        screenElement.style.border = "";
        screenElement.style.backgroundColor = "";
        poweredOn = true;
    }
}

// delete digit FIX FOR DELETING OPERATOR
function deleteNumber() {

    if (!operatorAssigned) {
        totalPhrase = currentOperand = totalPhrase.slice(0, -1);
    } else if (!rightOperandAssigned) {
        totalPhrase = totalPhrase.slice(0, -1);
        operatorAssigned = false;
        operator = "";
    }



    screenDiv.innerHTML = totalPhrase;


    if (totalPhrase == "") {
        clear();
    }
}

// make number negative FIX FOR 
function makeNumberNegative() {
    if (poweredOn == true) {
        currentOperand = (parseInt(currentOperand) * -1).toString();
        screenDiv.innerHTML = totalPhrase;
    }
}

// press 0
function showZero() {
    if (poweredOn == true) {
        if (totalPhrase == "0") {
            addToZero(zero);
        } else {
            appendNum(totalPhrase, zero);
        }
    }
}

// press 1
function showOne() {
    if (poweredOn == true) {
        if (totalPhrase == "0") {
            addToZero(one);
        } else {
            appendNum(totalPhrase, one);
        }
    }
}

// press 2
function showTwo() {
    if (poweredOn == true) {
        if (totalPhrase == "0") {
            addToZero(two);
        } else {
            appendNum(totalPhrase, two);
        }
    }
}

// press 3
function showThree() {
    if (poweredOn == true) {
        if (totalPhrase == "0") {
            addToZero(three);
        } else {
            appendNum(totalPhrase, three);
        }
    }
}

// press 4
function showFour() {
    if (poweredOn == true) {
        if (totalPhrase == "0") {
            addToZero(four);
        } else {
            appendNum(totalPhrase, four);
        }
    }
}

// press 5
function showFive() {
    if (poweredOn == true) {
        if (totalPhrase == "0") {
            addToZero(five);
        } else {
            appendNum(totalPhrase, five);
        }
    }
}

// press 6
function showSix() {
    if (poweredOn == true) {
        if (totalPhrase == "0") {
            addToZero(six);
        } else {
            appendNum(totalPhrase, six);
        }
    }
}

// press 7
function showSeven() {
    if (poweredOn == true) {
        if (totalPhrase == "0") {
            addToZero(seven);
        } else {
            appendNum(totalPhrase, seven);
        }
    }
}

// press 8
function showEight() {
    if (poweredOn == true) {
        if (totalPhrase == "0") {
            addToZero(eight);
        } else {
            appendNum(totalPhrase, eight);
        }
    }
}

// press 9
function showNine() {
    if (poweredOn == true) {
        if (totalPhrase == "0") {
            addToZero(nine);
        } else {
            appendNum(totalPhrase, nine);
        }
    }
}

// press +
function aboutToAdd() {
    if (operator == "") {
        assignOperand();
        assignOperator(add);
        totalPhrase = totalPhrase + "+";
        screenDiv.innerHTML = totalPhrase;
   
    }
}

// press -
function aboutToSubtract() {
    if (operator == "") {
        assignOperand();
        assignOperator(subtract);
        totalPhrase = totalPhrase + "-";
        screenDiv.innerHTML = totalPhrase;
    }
}

// press *
function aboutToMultiply() {
    if(operator == "") {
        assignOperand();
        assignOperator(multiply);
        totalPhrase = totalPhrase + "x";
        screenDiv.innerHTML = totalPhrase;
    }
}

// press /
function aboutToDivide() {
    if(operator == "") {
        assignOperand();
        assignOperator(divide);
        totalPhrase = totalPhrase + "/";
        screenDiv.innerHTML = totalPhrase;
    }
}

// press =
function equalsFunc() {
    assignOperand();
    equationTotal = operate(operator, leftOperand, rightOperand);
    screenDiv.innerHTML = totalPhrase + "=" + equationTotal;
}

// concatenate operand
function appendNum(numString, newNum) {
    currentOperand = currentOperand + newNum;
    totalPhrase = numString + newNum;
    screenDiv.innerHTML = totalPhrase;
}

// deal with zero start-state
function addToZero(num) {
    currentOperand = totalPhrase = num;
    screenDiv.innerHTML = totalPhrase;
}

// set left and right operands
function assignOperand() {
    if (operator == "") {
        leftOperand = parseInt(currentOperand);
        leftOperandAssigned = true;
        currentOperand = "";
    } else {
        rightOperand = parseInt(currentOperand);
        rightOperandAssigned = true;
        currentOperand = "";
    }
}


function assignOperator(oper) {
    operator = oper;
    operatorAssigned = true;
}

function runCalculator() {
    clear();
    
    clearButton.addEventListener('click', clear);
    powerButton.addEventListener('click', power);
    deleteButton.addEventListener('click', deleteNumber);
    // negativeButton.addEventListener('click', makeNumberNegative);
    // decimalButton.addEventListener('click', addDecimal);

    additionButton.addEventListener('click', aboutToAdd);
    subtractionButton.addEventListener('click', aboutToSubtract);
    multiplicationButton.addEventListener('click', aboutToMultiply);
    divisionButton.addEventListener('click', aboutToDivide);
    equalsButton.addEventListener('click', equalsFunc);

    zeroButton.addEventListener('click', showZero);
    oneButton.addEventListener('click', showOne);
    twoButton.addEventListener('click', showTwo);
    threeButton.addEventListener('click', showThree);
    fourButton.addEventListener('click', showFour);
    fiveButton.addEventListener('click', showFive);
    sixButton.addEventListener('click', showSix);
    sevenButton.addEventListener('click', showSeven);
    eightButton.addEventListener('click', showEight);
    nineButton.addEventListener('click', showNine);
}





