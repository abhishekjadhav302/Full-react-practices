import ExpenseItem from "./ExpenseItem";
import "./ExpenseApp.css";

const ExpenseApp = () => {
  const expense_data = [
    //emoji shotcut : windows + .

    {
      id: 1,
      date: new Date(2026, 6, 2),
      title: "🚗CAR EMI",
      amount: 25000,
    },
    {
      id: 2,
      date: new Date(2026, 6, 5),
      title: "🏠HOME EMI",
      amount: 35000,
    },
    {
      id: 3,
      date: new Date(2026, 6, 8),
      title: "Dmart",
      amount: 10000,
    },
    {
      id: 4,
      date: new Date(2026, 6, 5),
      title: "🛜Wifi and Netflix",
      amount: 1000,
    },
    {
      id: 5,
      date: new Date(2026, 5, 27),
      title: "💸Electricity Bill",
      amount: 2300,
    },
    {
      id: 6,
      date: new Date(2026, 5, 88),
      title: "⛽Petrol bill",
    },
  ];

  return (
    <div className="card">
      <h1>Expense App</h1>

      {expense_data.map((expense) => {
        return (
          <ExpenseItem
            key={expense.id}
            date={expense.date}
            title={expense.title}
            amount={expense.amount}
          />
        );
      })}

      {/* <ExpenseItem
        date={expense_data[0].date}
        title={expense_data[0].title}
        amount={expense_data[0].amount}
      />
      <ExpenseItem
        date={expense_data[1].date}
        title={expense_data[1].title}
        amount={expense_data[1].amount}
      />
      <ExpenseItem
        date={expense_data[2].date}
        title={expense_data[2].title}
        amount={expense_data[2].amount}
      />
      <ExpenseItem
        date={expense_data[3].date}
        title={expense_data[3].title}
        amount={expense_data[3].amount}
      /> */}
    </div>
  );
};
export default ExpenseApp;
