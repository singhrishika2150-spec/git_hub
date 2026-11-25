
let addElem = document.getElementById("add");
let subElem = document.getElementById("sub");
let mulElem = document.getElementById("mul");
let divElem = document.getElementById("div");

let numberElem = document.querySelectorAll(".number");

let clearElem = document.getElementById("clear");
let deleteElem = document.getElementById("delete");

let calculatorElem = document.getElementById("calculate");
let outputElem = document.getElementById("output");

let firstNumber = "";
let secondNumber = "";
let selectedOperator = "";
let selectedElem = null;


numberElem.forEach(function(button) {
    button.addEventListener('click', function() {

        if (selectedOperator === "") {
            if (button.textContent === "." && firstNumber.includes(".")) {
                return;
            }

            firstNumber += button.textContent;
            outputElem.textContent = firstNumber;
        }
        else {
            if (button.textContent === "." && secondNumber.includes(".")) {
                return;
            }

            secondNumber += button.textContent;
            outputElem.textContent = secondNumber;
        }

    });
});


function selectOperator(elem) {

    if (firstNumber === "") {
        return;
    }

   
    if (selectedElem !== null) {
        selectedElem.style.backgroundColor = "";
        selectedElem.style.color = "";
    }

    
    selectedElem = elem;
    selectedOperator = elem.textContent.trim();

   
    elem.style.backgroundColor = "purple";
    elem.style.color = "white";
}

addElem.addEventListener('click', function() {
    selectOperator(addElem);
});

subElem.addEventListener('click', function() {
    selectOperator(subElem);
});

mulElem.addEventListener('click', function() {
    selectOperator(mulElem);
});

divElem.addEventListener('click', function() {
    selectOperator(divElem);
});


calculatorElem.addEventListener('click', function() {

    if (firstNumber === "" || secondNumber === "" || selectedOperator === "") {
        return;
    }

    let valOne = Number(firstNumber);
    let valTwo = Number(secondNumber);
    let result;

    switch(selectedOperator) {

        case "+":
            result = valOne + valTwo;
            break;

        case "-":
            result = valOne - valTwo;
            break;

        case "*":
            result = valOne * valTwo;
            break;

        case "/":
            if (valTwo === 0) {
                outputElem.textContent = "Cannot divide by 0";
                return;
            }
            result = valOne / valTwo;
            break;
    }

    outputElem.textContent = result;

    firstNumber = String(result);
    secondNumber = "";
    selectedOperator = "";

    if (selectedElem !== null) {
        selectedElem.style.backgroundColor = "";
        selectedElem.style.color = "";
        selectedElem = null;
    }

});


clearElem.addEventListener('click', function() {

    firstNumber = "";
    secondNumber = "";
    selectedOperator = "";

    outputElem.textContent = "0";

    if (selectedElem !== null) {
        selectedElem.style.backgroundColor = "";
        selectedElem.style.color = "";
        selectedElem = null;
    }

});


deleteElem.addEventListener('click', function() {

    if (selectedOperator === "") {
        firstNumber = firstNumber.slice(0, -1);
        outputElem.textContent = firstNumber || "0";
    }
    else {
        secondNumber = secondNumber.slice(0, -1);
        outputElem.textContent = secondNumber || "0";
    }

});
