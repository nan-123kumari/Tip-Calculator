const billInput = document.getElementById("bill");
const customTipInput = document.getElementById("customTip");
const peopleInput = document.getElementById("people");

const tipAmountEl = document.getElementById("tipAmount");
const grandTotalEl = document.getElementById("grandTotal");
const perPersonEl = document.getElementById("perPerson");

const billError = document.getElementById("billError");
const tipError = document.getElementById("tipError");
const peopleError = document.getElementById("peopleError");

const tipButtons = document.querySelectorAll(".tip-btn");

let selectedTip = 10;

/* -------------------------
   Tip Button Selection
-------------------------- */

tipButtons.forEach(button => {

    button.addEventListener("click", () => {

        tipButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        selectedTip =
            Number(button.dataset.tip);

        customTipInput.value = "";

        calculate();
    });
});

/* -------------------------
   Validation
-------------------------- */

function validateBill() {

    const value =
        parseFloat(billInput.value);

    if (
        isNaN(value) ||
        value <= 0
    ) {
        billError.textContent =
            "Bill must be greater than 0";
        return false;
    }

    billError.textContent = "";
    return true;
}

function validateTip() {

    let tip =
        customTipInput.value !== ""
        ? Number(customTipInput.value)
        : selectedTip;

    if (
        tip < 0 ||
        tip > 100
    ) {
        tipError.textContent =
            "Tip must be between 0 and 100";
        return false;
    }

    tipError.textContent = "";
    return true;
}

function validatePeople() {

    const people =
        Number(peopleInput.value);

    if (
        !Number.isInteger(people) ||
        people < 1
    ) {
        peopleError.textContent =
            "Minimum 1 person required";
        return false;
    }

    peopleError.textContent = "";
    return true;
}

/* -------------------------
   Calculation
-------------------------- */

function calculate() {

    const validBill =
        validateBill();

    const validTip =
        validateTip();

    const validPeople =
        validatePeople();

    if (
        !validBill ||
        !validTip ||
        !validPeople
    ) {
        return;
    }

    const bill =
        Number(billInput.value);

    const people =
        Number(peopleInput.value);

    const tipPercent =
        customTipInput.value !== ""
        ? Number(customTipInput.value)
        : selectedTip;

    const tipAmount =
        bill * tipPercent / 100;

    const total =
        bill + tipAmount;

    const perPerson =
        total / people;

    tipAmountEl.textContent =
        `Rs ${tipAmount.toFixed(2)}`;

    grandTotalEl.textContent =
        `Rs ${total.toFixed(2)}`;

    perPersonEl.textContent =
        `Rs ${perPerson.toFixed(2)}`;
}

/* -------------------------
   Live Updates
-------------------------- */

billInput.addEventListener(
    "input",
    calculate
);

customTipInput.addEventListener(
    "input",
    () => {

        tipButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        calculate();
    }
);

peopleInput.addEventListener(
    "input",
    calculate
);

/* -------------------------
   Reset
-------------------------- */

document
.getElementById("resetBtn")
.addEventListener("click", () => {

    billInput.value = "";
    customTipInput.value = "";
    peopleInput.value = 1;

    selectedTip = 10;

    tipButtons.forEach(btn =>
        btn.classList.remove("active")
    );

    tipButtons[0].classList.add("active");

    billError.textContent = "";
    tipError.textContent = "";
    peopleError.textContent = "";

    tipAmountEl.textContent = "Rs 0.00";
    grandTotalEl.textContent = "Rs 0.00";
    perPersonEl.textContent = "Rs 0.00";
});