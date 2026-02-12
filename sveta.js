let budget = 6000;

const budgetAmount = document.getElementById("budget-amount");
const expenseInput = document.getElementById("expense-input");
const message = document.getElementById("message");
const categoryButtons = document.querySelectorAll(".category-btn");

function updateBudget() {
    budgetAmount.textContent = budget;
}

function showMessage(text) {
    message.textContent = text;
}

function isValidExpense(value){
    if (value === "" || value <= 0) {
        showMessage("Enter a valid amount");
        return false;  
    }
    return true;
}


function handleExpense(category) {
    const expense = Number(expenseInput.value);
    if (!isValidExpense(expense)) {
        return;
    }

    if (expense > budget) {
        showMessage("Not enough funds");
        return;
    }

    budget -= expense;
    updateBudget();

    showMessage(`-${expense}$ on ${category}`);
    expenseInput.value="";
}



categoryButtons.forEach(button => {
    button.addEventListener("click", function () {
        const category = button.dataset.category;
        handleExpense(category);
    });
});


updateBudget();