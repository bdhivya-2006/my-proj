let totalIncome = 0;
let totalExpense = 0;
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function addIncome() {
    let income = Number(document.getElementById("incomeInput").value);
     totalIncome += income;
     document.getElementById("income").innerText = "₹" + totalIncome.toFixed(2);
     localStorage.setItem("income", totalIncome);
     updateBalance();
    addTransaction("income added","income",income);
document.getElementById("incomeInput").value ="";
}

function addExpense() {
    let description= document.getElementById("expenseDescription").value;
    let expense = Number(document.getElementById("expenseInput").value);
    if (expense <= 0 || isNaN(expense)) {
        alert("Please enter a valid expense amount");
        return;
    }
    
    if (!description || description.trim() === "") {
        alert("Please enter an expense name");
        return;
    }

     totalExpense += expense;

document.getElementById("expense").innerText = "₹" + totalExpense.toFixed(2);
localStorage.setItem("expense", totalExpense);

updateBalance();
 addTransaction(description,"expense",expense);
document.getElementById("expenseInput").value ="";
}

function updateBalance() {
    let balance = totalIncome - totalExpense;

document.getElementById("balance").innerText = "₹" + balance.toFixed(2);
}

function addTransaction(desc,type,amount)
{
    let tbody=document.querySelector("#transactiontable tbody");
    let row=tbody.insertRow();
    row.insertCell(0).innerText=desc;
    row.insertCell(1).innerText=type;
    row.insertCell(2).innerText="₹"+ amount.toFixed(2);
}
function addTransaction(desc, type, amount)
{
    let tbody = document.querySelector("#transactiontable tbody");
    let row = tbody.insertRow();
    row.insertCell(0).innerText = desc;
    row.insertCell(1).innerText = type.charAt(0).toUpperCase() + type.slice(1);
    let amountCell = row.insertCell(2);

    if(type === "income"){
        amountCell.innerHTML = `<span style="color:green;font-weight:bold;">+₹${amount.toFixed(2)}</span>`;
    }
    else{
        amountCell.innerHTML = `<span style="color:red;font-weight:bold;">-₹${amount.toFixed(2)}</span>`;
    }
}
function addTransaction(desc,type,amount){
     let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

    transactions.push({
        description: desc,
        type: type,
        amount: amount
    });
    localStorage.setItem("transactions",JSON.stringify(transactions));
}