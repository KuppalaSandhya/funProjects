const addTransaction = function (transactions, newTransaction) {
  return [...transactions, ...newTransaction];
};

const startingBudget = function () {
  return {currency: "INR", transactions: [], hasError: false};
};

const getFormattedTransactions = function (transactions, currentBudget) {
  const array = [];
  for (const transaction of transactions) {
    const {id = 0, category, amount, type} = transaction;
    const formattedType = type.trim().toLowerCase();

    if (type !== "expense" && type !== "income") {
      currentBudget.hasError = true;
    }

    const formattedCategory = category.trim().toLowerCase();
    array.push({id, category: formattedCategory, amount, type: formattedType});
  }
  return array;
};

const expenseBudjetTracker = function (transactions, currentBudget) {
  const parsed = getFormattedTransactions(transactions, currentBudget);
  const addedTranasactions = addTransaction(currentBudget.transactions, parsed);
  currentBudget.transactions = addedTranasactions;
  return currentBudget;
};

const transactions = [{id: 5, category: "movie", amount: 200, type: "expense"}];
let currentBudget = startingBudget();
console.log(expenseBudjetTracker(transactions, currentBudget));
