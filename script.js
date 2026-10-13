const theme = document.getElementById("theme");
const initialBalanceInput = document.getElementById("initialBalance");
const setInitialBalanceButton = document.getElementById("setInitialBalance");
const amountInput = document.getElementById("amount");
const descriptionInput = document.getElementById("description");
const addTransactionButton = document.getElementById("transaction");
const transactionTable = document.getElementById("transactionTable");
const typeInput = document.getElementById("type");
const balanceDisplay = document.getElementById("balance");
const incomeDisplay = document.getElementById("income");
const expenseDisplay = document.getElementById("expense");

let initialBalance = 0;
let transactions = [];

function updateSummary() {
    const totalIncome = transactions
        .filter((item) => item.type === "income")
        .reduce((total, item) => total + item.amount, 0);
    const totalExpense = transactions
        .filter((item) => item.type === "expense")
        .reduce((total, item) => total + item.amount, 0);
    const balance = initialBalance + totalIncome - totalExpense;

    balanceDisplay.textContent = `Balance: ${balance.toFixed(2)}`;
    incomeDisplay.textContent = `Income: ${totalIncome.toFixed(2)}`;
    expenseDisplay.textContent = `Expense: ${totalExpense.toFixed(2)}`;
}

function renderTransactions() {
    transactionTable.querySelector("tbody").replaceChildren();

    transactions.forEach((item) => {
        const row = document.createElement("tr");
        const descriptionCell = document.createElement("td");
        const typeCell = document.createElement("td");
        const amountCell = document.createElement("td");
        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        descriptionCell.textContent = item.description;
        typeCell.textContent = item.type === "income" ? "Income" : "Expense";
        amountCell.textContent = item.amount.toFixed(2);
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => {
            transactions = transactions.filter((transaction) => transaction.id !== item.id);
            renderTransactions();
            updateSummary();
        });

        actionCell.append(deleteButton);
        row.append(descriptionCell, typeCell, amountCell, actionCell);
        transactionTable.querySelector("tbody").append(row);
    });
}

setInitialBalanceButton.addEventListener("click", () => {
    const balance = Number(initialBalanceInput.value);
    if (initialBalanceInput.value.trim() === "" || !Number.isFinite(balance) || balance < 0) {
        initialBalanceInput.setCustomValidity("Enter a starting balance of 0 or more.");
        initialBalanceInput.reportValidity();
        return;
    }

    initialBalanceInput.setCustomValidity("");
    initialBalance = balance;
    updateSummary();
});

initialBalanceInput.addEventListener("input", () => initialBalanceInput.setCustomValidity(""));

addTransactionButton.addEventListener("click", () => {
    const amount = Number(amountInput.value);
    const description = descriptionInput.value.trim();

    amountInput.setCustomValidity("");
    descriptionInput.setCustomValidity("");
    typeInput.setCustomValidity("");

    if (typeInput.value !== "income" && typeInput.value !== "expense") {
        typeInput.setCustomValidity("Select Income or Expense.");
        typeInput.reportValidity();
        return;
    }
    if (amountInput.value.trim() === "" || !Number.isFinite(amount) || amount <= 0) {
        amountInput.setCustomValidity("Enter an amount greater than 0.");
        amountInput.reportValidity();
        return;
    }
    if (description === "") {
        descriptionInput.setCustomValidity("Enter a transaction description.");
        descriptionInput.reportValidity();
        return;
    }

    transactions.push({
        id: crypto.randomUUID(),
        description,
        type: typeInput.value,
        amount
    });
    renderTransactions();
    updateSummary();

    amountInput.value = "";
    descriptionInput.value = "";
    typeInput.value = "";
});

amountInput.addEventListener("input", () => amountInput.setCustomValidity(""));
descriptionInput.addEventListener("input", () => descriptionInput.setCustomValidity(""));
typeInput.addEventListener("change", () => typeInput.setCustomValidity(""));

theme.addEventListener("change", () => {
    document.body.classList.toggle("light-theme", theme.value === "light");
});

renderTransactions();
updateSummary();

