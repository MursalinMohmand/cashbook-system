const transactionForm = document.getElementById("transactionForm");
const transactionsTable = document.getElementById("transactionsTable");
const submitBtn = transactionForm.querySelector("button[type='submit']");
let totalIncome = document.getElementById("totalIncome");
let totalExpense = document.getElementById("totalExpense");
let netBalance = document.getElementById("netBalance");

let editID = null;

transactionForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const amount = document.getElementById("amount").value;
  const trType = document.getElementById("type").value;
  const shamsiDate = document.getElementById("shamsiDate").value;

  transactionsTable.innerHTML = "";

  if (editID === null) {
    await fetch("/api/transuction", {
      method: "post",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({ title, amount, trType, shamsiDate }),
    });
  } else {
    await fetch(`/api/transuction/${editID}`, {
      method: "put",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({ title, amount, trType, shamsiDate }),
    });
  }

  submitBtn.textContent = "ثبت در دفتر";
  submitBtn.style.backgroundColor = "";

  transactionForm.reset();
  getAllTransuction();

  editID = null;
});

async function getAllTransuction() {
  const response = await fetch("/api/transuction");
  const data = await response.json();

  transactionsTable.innerHTML = "";

  let ttlincome = 0;
  let ttlexpense = 0;

  data.map((item) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
        <td>${item.title}</td>
        <td>${item.trType}</td>
        <td>${item.amount}</td>
        <td>${item.shamsiDate}</td>
        <td>
        <td>
         <div class="action-buttons">
         <button type="button" class="btn-table btn-update" onclick="editTransaction('${item._id}')">Update</button>
         <button type="button" class="btn-table btn-delete" onclick="deleteTransaction('${item._id}')">Delete</button>
         </div>
        </td>
        `;

    if (item.trType == "income") {
      ttlincome += Number(item.amount);
    } else {
      ttlexpense += item.amount;
    }

    transactionsTable.appendChild(tr);
  });
  totalExpense.textContent = ttlexpense;
  totalIncome.textContent = ttlincome;

  netBalance.textContent = ttlincome - ttlexpense;
}

async function deleteTransaction(id) {
  await fetch(`/api/transuction/${id}`, {
    method: "DELETE",
  });
  getAllTransuction();
}

async function editTransaction(id) {
  const response = await fetch(`/api/transuction/${id}`);
  const item = await response.json();

  document.getElementById("title").value = item.title;
  document.getElementById("amount").value = item.amount;
  document.getElementById("type").value = item.trType;
  document.getElementById("shamsiDate").value = item.shamsiDate;

  editID = id;
  submitBtn.textContent = "به‌روزرسانی تراکنش";
  submitBtn.style.backgroundColor = "#f59e0b";
}

getAllTransuction();
