let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let historyTable = document.getElementById("historyTable");

transactions.forEach(transaction => {
    let row = document.createElement("tr");

    let icon = transaction.type === "income" ? "⬆️" : "⬇️";
    let className = transaction.type === "income" ? "income" : "expense";

    row.innerHTML = `
        <td class="${className}">${icon} ${transaction.type}</td>
        <td>${transaction.description}</td>
        <td class="${className}">₹${transaction.amount}</td>
    `;

    historyTable.appendChild(row);
});
function goBack(){
    window.location.href = "index.html";
}