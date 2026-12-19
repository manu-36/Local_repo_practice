let transactions =
    JSON.parse(localStorage.getItem("transactions")) || [];

function saveData() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

function addTransaction() {
    const description =
        document.getElementById("description").value.trim();

    const amount =
        Number(document.getElementById("amount").value);

    const type =
        document.getElementById("type").value;

    if (!description || !Number.isFinite(amount) || amount <= 0) {
        alert("Enter a valid description and amount!");
        return;
    }

    transactions.push({
        id: Date.now(),
        description,
        amount,
        type
    });

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";

    saveData();
    displayTransactions();
}

function deleteTransaction(id) {
    transactions = transactions.filter(
        transaction => transaction.id !== id
    );

    saveData();
    displayTransactions();
}

function displayTransactions() {
    const list = document.getElementById("transactionList");
    list.innerHTML = "";

    let income = 0;
    let expense = 0;

    transactions.forEach(transaction => {
        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }

        const li = document.createElement("li");
        li.className = transaction.type;

        const details = document.createElement("span");
        details.textContent =
            `${transaction.description} - ₹${transaction.amount}`;

        const button = document.createElement("button");
        button.textContent = "Delete";
        button.style.width = "auto";
        button.onclick = () =>
            deleteTransaction(transaction.id);

        li.append(details, button);
        list.appendChild(li);
    });

    document.getElementById("income").textContent =
        `₹${income.toFixed(2)}`;

    document.getElementById("expense").textContent =
        `₹${expense.toFixed(2)}`;

    document.getElementById("balance").textContent =
        `₹${(income - expense).toFixed(2)}`;
}

displayTransactions();
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");

    const button = document.getElementById("themeBtn");

    button.textContent =
        document.body.classList.contains("dark-mode")
        ? "Light Mode"
        : "Dark Mode";
}