let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

let table = document.getElementById("transactionTable");

let income = 0;
let expenses = {};

// fill table + calculate chart data
transactions.forEach(t => {

    let amount = Number(t.amount);

    // ✅ ADD ROW IN TABLE
    let row = table.insertRow();

    let icon = t.type === "income" ? "⬆️" : "⬇️";

    row.insertCell(0).innerHTML =
    `<span class="${t.type === "income" ? "income" : "expense"}">
        ${icon}
     </span> ${t.description}`;
    row.insertCell(1).innerText = t.type;
    row.insertCell(2).innerText = "₹" + amount;

    // ✅ CALCULATE FOR CHART
    if (t.type === "income") {
        income += amount;
    } else {
        let key = t.description;

        if (expenses[key]) {
            expenses[key] += amount;
        } else {
            expenses[key] = amount;
        }
    }
});

// chart data
let labels = ["Income", ...Object.keys(expenses)];
let data = [income, ...Object.values(expenses)];

// colors
let colors = labels.map((_, i) =>
    ["#2ecc71","#e74c3c","#3498db","#f39c12","#9b59b6","#1abc9c"][i % 6]
);

// pie chart
new Chart(document.getElementById("myChart"), {
    type: "pie",
    data: {
        labels: labels,
        datasets: [{
            data: data,
            backgroundColor: colors
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            tooltip: {
                callbacks: {
                    label: function(context) {
                        let total = context.dataset.data.reduce((a, b) => a + b, 0);
                        let value = context.raw;
                        let percent = ((value / total) * 100).toFixed(1);

                        return `${context.label}: ₹${value} (${percent}%)`;
                    }
                }
            }
        }
    }
});