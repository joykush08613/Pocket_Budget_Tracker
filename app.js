// Local Storage Key Hooks definition pointers
const STORAGE_EXPENSES_KEY = "pocket_budget_expenses";
const STORAGE_LIMIT_KEY = "pocket_budget_limit";

// Primary state memory allocation pools
let budgetLimit = parseFloat(localStorage.getItem(STORAGE_LIMIT_KEY)) || 20000; // Default fallback to 20k
let expenses = JSON.parse(localStorage.getItem(STORAGE_EXPENSES_KEY)) || [];

// Target DOM component nodes collection hooks
const remainingAmountLabel = document.getElementById('remaining-amount');
const totalSpentLabel = document.getElementById('total-spent');
const limitDisplayLabel = document.getElementById('limit-display');
const progressFillBar = document.getElementById('progress-fill');

const expenseAmountInput = document.getElementById('expense-amount');
const expenseCategorySelect = document.getElementById('expense-category');
const expenseNoteInput = document.getElementById('expense-note');
const addExpenseBtn = document.getElementById('add-expense-btn');
const editBudgetBtn = document.getElementById('edit-budget-btn');
const expenseListContainer = document.getElementById('expense-list');

// 1. Core Computational Math Pipeline Logic Engine
function updateDashboardMetrics() {
    // Accumulate sum total spending utilizing javascript reduce processing loops
    const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);
    const remainingBalance = budgetLimit - totalSpent;

    // Direct interface string payload updates
    totalSpentLabel.textContent = `Ksh ${totalSpent.toLocaleString()}`;
    remainingAmountLabel.textContent = `Ksh ${remainingBalance.toLocaleString()}`;
    limitDisplayLabel.textContent = `Ksh ${budgetLimit.toLocaleString()}`;

    // Adjust balance warning color formatting bounds
    if (remainingBalance < 0) {
        remainingAmountLabel.style.color = "#ef4444"; // Red for debt overdraw limits
    } else {
        remainingAmountLabel.style.color = "#0284c7"; // Blue normal operational bounds
    }

    // Mathematical calculations for progress bar filling percentages
    let percentage = (totalSpent / budgetLimit) * 100;
    if (percentage > 100) percentage = 100; // Cap width scaling at max bar thresholds

    progressFillBar.style.width = `${percentage}%`;

    // Dynamic warning coloration switching based on budget depletion states
    if (percentage >= 90) {
        progressFillBar.style.backgroundColor = "#ef4444"; // Critical Danger state red
    } else if (percentage >= 70) {
        progressFillBar.style.backgroundColor = "#f97316"; // Warning threshold orange
    } else {
        progressFillBar.style.backgroundColor = "#10b981"; // Fresh green balance left
    }

    renderExpenseLedgerRows();
}

// 2. DOM Rendering List Loop Construction Engine
function renderExpenseLedgerRows() {
    expenseListContainer.innerHTML = "";

    if (expenses.length === 0) {
        expenseListContainer.innerHTML = `<p style="text-align:center; color:#94a3b8; font-size:13px; padding-top:20px;">No expenses logged yet.</p>`;
        return;
    }

    // Render operations reversed to stream most recent logs directly to the top display
    [...expenses].reverse().forEach((item, index) => {
        // Correcting reversed index pointer math positioning indices
        const originalIndex = expenses.length - 1 - index;

        const row = document.createElement('div');
        row.classList.add('expense-item');

        row.innerHTML = `
            <div class="item-left">
                <h4>${item.note || item.category}</h4>
                <small>${item.category}</small>
            </div>
            <div class="item-right">
                <span class="item-amount">Ksh ${item.amount.toLocaleString()}</span>
                <button class="delete-btn" onclick="deleteExpenseEntry(${originalIndex})">×</button>
            </div>
        `;
        expenseListContainer.appendChild(row);
    });
}

// 3. User Interaction Action State Drivers
addExpenseBtn.addEventListener('click', () => {
    const amount = parseFloat(expenseAmountInput.value);
    const category = expenseCategorySelect.value;
    const note = expenseNoteInput.value.trim();

    if (isNaN(amount) || amount <= 0) {
        alert("Please specify a valid transaction transaction amount.");
        return;
    }

    // Construct array item dataset model instance block
    const newTransaction = {
        amount: amount,
        category: category,
        note: note,
        timestamp: new Date().getTime()
    };

    expenses.push(newTransaction);
    saveDataToLocalStorage();
    updateDashboardMetrics();

    // Reset interaction entry input forms completely
    expenseAmountInput.value = "";
    expenseNoteInput.value = "";
});

// 4. Record Erasure Target Splice Methods bounded directly to window execution contexts
window.deleteExpenseEntry = function(targetIndex) {
    expenses.splice(targetIndex, 1);
    saveDataToLocalStorage();
    updateDashboardMetrics();
};

// 5. Threshold Constraints Management Modifier Prompt Boxes
editBudgetBtn.addEventListener('click', () => {
    const newUserLimitInput = prompt("Enter your new maximum monthly spending allowance (Ksh):", budgetLimit);
    const parsedLimit = parseFloat(newUserLimitInput);

    if (!isNaN(parsedLimit) && parsedLimit > 0) {
        budgetLimit = parsedLimit;
        localStorage.setItem(STORAGE_LIMIT_KEY, budgetLimit);
        updateDashboardMetrics();
    }
});

// Helper Sync Persistence Function
function saveDataToLocalStorage() {
    localStorage.setItem(STORAGE_EXPENSES_KEY, JSON.stringify(expenses));
}

// Initial engine activation loop boot sequence triggers
updateDashboardMetrics();