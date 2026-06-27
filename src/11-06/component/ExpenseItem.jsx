import "./ExpenseItem.css";
import ExpenseDate from "./ExpenseDate";

const ExpenseItem = (props) => {
  return (
    <div className="expenses-item">
      <ExpenseDate date={props.date} />
      <div className="title">{props.title}</div>
      <div className="amount">Rs. {props.amount}</div>
    </div>
  );
};
export default ExpenseItem;
