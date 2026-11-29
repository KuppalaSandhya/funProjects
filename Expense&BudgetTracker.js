const getStatement = function (transactions, currency) {
  const statement = [];

  for (const transaction of transactions) {
    const {type, category, amount} = transaction;
    const singleStatement = `[${type}] ${category} : ${currency} ${amount} `;
    statement.push(singleStatement);
  }
  return statement;
};

const getHighestCategory = function (category) {
  let highestAmount = 0;
  let highestCategory = null;
  for (const [key, value] of Object.entries(category)) {
    if (value > highestAmount) {
      highestAmount = value;
      highestCategory = key;
    }
  }

  return {highestAmount, highestCategory};
};

const getCategoryTotals = function (transactions) {
  const newCategory = {};

  for (const transaction of transactions) {
    if (transaction.type === "expense") {
      if (transaction.category in newCategory) {
        newCategory[transaction.category] += transaction.amount;
      } else {
        newCategory[transaction.category] = transaction.amount;
      }
    }
  }

  return newCategory;
};

const calcBalance = function (transactions) {
  let balance = 0;
  for (const transaction of transactions) {
    switch (transaction.type) {
      case "expense":
        balance -= transaction.amount;
        break;

      case "income":
        balance += transaction.amount;
    }
  }
  return balance;
};

const getSummarizedBudget = function (currentBudget) {
  const {transactions, currency} = currentBudget;
  const balance = calcBalance(transactions);
  const category = getCategoryTotals(transactions);
  const {highestAmount, highestCategory} = getHighestCategory(category);
  const statement = getStatement(transactions, currency);

  return {
    ...currentBudget,
    balance,
    category,
    highestAmount,
    highestCategory,
    statement,
  };
};

const getFormattedTransactions = function (transactions, currentBudget) {
  const array = [];
  for (const transaction of transactions) {
    const {id = 0, category, amount, type} = transaction;
    const formattedType = type.trim().toLowerCase();

    if (formattedType !== "expense" && formattedType !== "income") {
      const error = `Invalid type for transaction ${transaction.id}`;
      return {...currentBudget, hasError: true, error};
    }

    if (amount <= 0) {
      const error = `Invalid amount for transaction ${transaction.id}`;
      return {...currentBudget, hasError: true, error};
    }

    const formattedCategory = category.trim().toLowerCase();
    array.push({id, category: formattedCategory, amount, type: formattedType});
  }
  return {...currentBudget, transactions: array};
};

const expenseBudgetTracker = function (transactions, currentBudget) {
  const updatedCategory = getFormattedTransactions(transactions, currentBudget);

  if (updatedCategory.hasError) {
    return updatedCategory;
  }

  const summarizedBudget = getSummarizedBudget(updatedCategory);
  return summarizedBudget;
};

const startingBudget = function () {
  return {
    currency: "INR",
    transactions: [],
    hasError: false,
  };
};

let currentBudget = startingBudget();
const transactions = [
  {id: 5, category: "movie", amount: 200, type: "expense"},
  {id: 4, category: "salary", amount: 15000, type: "income"},
  {id: 3, category: "movie", amount: 300, type: "expense"},
  {id: 2, category: "movie", amount: 600, type: "expense"},
  {id: 1, category: "food", amount: 600, type: "expense"},
];
const newBudget = expenseBudgetTracker(transactions, currentBudget);

console.log(newBudget);
