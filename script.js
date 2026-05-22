let expenseName = document.getElementById("expenseName");
let expenseAmount = document.getElementById("expenseAmount");
let addBtn = document.getElementById("addBtn");
let expenseList = document.getElementById("expenseList");
let totalElement = document.getElementById("total");

let expenses = [];
let total = 0;

addBtn.onclick = function(){
    let name = expenseName.value;
    let amount = Number(expenseAmount.value);
    
    if(name !== "" && amount > 0){

        let expense = {
            name: name,
            amount: amount
        };

        expenses.push(expense);

        total += amount;
       
        updatetotal();

        addExpenseToPage(expense);

        expenseName.value = "";
        expenseAmount.value = "";
    }

};

function addExpenseToPage(expense){

    let li = document.createElement("li");
    li.textContent = expense.name + "-" + expense.amount + "جنيه";

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "حذف";

    deleteBtn.onclick = function(){

        li.remove();

        total -= expense.amount;
        updatetotal();
    };

    li.appendChild(deleteBtn);
    expenseList.appendChild(li);
}

function updatetotal(){

    totalElement.textContent = "اجمالي المصروفات: " + total + " جنيه";
}