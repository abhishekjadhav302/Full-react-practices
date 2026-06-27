import "./ExpenseDate.css";

const ExpenseDate = (props) => {
  const year = props.date.getFullYear();
  const month = props.date.toLocaleString("en-US", { month: "long" });
  const day = props.date.getDate();

  return (
    <div className="date">
      <div className="year">{year}</div>
      <div className="month">{month}</div>
      <div className="current_date">{day}</div>
    </div>
  );
};
export default ExpenseDate;
