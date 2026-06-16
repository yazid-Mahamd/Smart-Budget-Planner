let totalSalary = 0;
let expenses = [];

const salaryInput = document.getElementById("total-salary");
const setSalaryBtn = document.getElementById("set-salary-btn");
const expenseTitle = document.getElementById("expense-title");
const expenseAmount = document.getElementById("expense-amount");
const expenseCategory = document.getElementById("expense-category");
const addExpenseBtn = document.getElementById("add-expense-btn");
const remainingBalanceDisplay = document.getElementById("remaining-balance");
const statusCard = document.getElementById("status-card");
const expensesList = document.getElementById("expenses-list");
const filterCategory = document.getElementById("filter-category");

setSalaryBtn.addEventListener("click", () => {
  const value = parseFloat(salaryInput.value);
  if (!isNaN(value) && value >= 0) {
    totalSalary = value;
    updateUI(filterCategory.value);
  } else {
    alert("برجاء إدخال قيمة صحيحة للراتب الشهري.");
  }
});

addExpenseBtn.addEventListener("click", () => {
  const title = expenseTitle.value.trim();
  const amount = parseFloat(expenseAmount.value);
  const category = expenseCategory.value;

  if (title === "" || isNaN(amount) || amount <= 0) {
    alert("برجاء إدخال بيانات المصروف بشكل صحيح (الاسم والمبلغ أكبر من 0).");
    return;
  }

  const newExpense = {
    id: Date.now(),
    title: title,
    amount: amount,
    category: category,
  };

  expenses.push(newExpense);

  expenseTitle.value = "";
  expenseAmount.value = "";

  updateUI(filterCategory.value);
});

filterCategory.addEventListener("change", (e) => {
  updateUI(e.target.value);
});

function updateUI(filter = "all") {
  const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
  const remaining = totalSalary - totalExpenses;

  remainingBalanceDisplay.textContent = `${remaining.toFixed(2)} ج.م`;

  if (remaining < 0) {
    statusCard.className = "balance-card danger";
  } else {
    statusCard.className = "balance-card safe";
  }

  expensesList.innerHTML = "";

  const displayedExpenses =
    filter === "all"
      ? expenses
      : expenses.filter((exp) => exp.category === filter);

  if (displayedExpenses.length === 0) {
    expensesList.innerHTML = `<p class="empty-msg">لا توجد مصاريف في هذا القسم.</p>`;
    return;
  }

  displayedExpenses.forEach((exp) => {
    const li = document.createElement("li");
    li.className = `expense-item ${exp.category}`;
    li.innerHTML = `
            <div class="expense-info">
                <span class="title">${exp.title}</span>
                <span class="cat">${translateCategory(exp.category)}</span>
            </div>
            <div class="expense-amount" style="color: #dc2626;">-${exp.amount.toFixed(2)} ج.م</div>
        `;
    expensesList.appendChild(li);
  });
}

function translateCategory(cat) {
  const categories = {
    housing: "🏠 السكن والخدمات",
    food: "🍏 الطعام والمشتريات",
    entertainment: "🎮 الترفيه والخروج",
    other: "📦 أخرى",
  };
  return categories[cat] || cat;
}
