import { useState } from "react";

const Expenses = () => {
  const [date, setDate] = useState("");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const [error, setError] = useState("");

  const [expense, setExpense] = useState(() => {
    const data = localStorage.getItem("expense");
    return data ? JSON.parse(data) : [];
  });

  const [search, setSearch] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const isValid = date && title && Number(amount) > 0 && category;

    if (isValid) {
      const newData = { id: Date.now(), date, title, amount, category };

      const expenseData = [...expense, newData];
      setExpense(expenseData);

      localStorage.setItem("expense", JSON.stringify(expenseData));

      setDate("");
      setTitle("");
      setAmount("");
      setCategory("");
      setError("");
    } else {
      setError("All Fields Are Required!!");
    }
  };

  const deleteRecord = (id) => {
    const filterExpense = expense.filter((item) => item.id !== id);

    setExpense(filterExpense);

    localStorage.setItem("expense", JSON.stringify(filterExpense));
  };

  const searchRecord = expense.filter((item) =>
    item.category.toLowerCase().includes(search.toLowerCase()),
  );

  // const updateRecord = (id) => {
  //   // if()
  // };

  return (
    <div className="bg-gray-700 p-2.5">
      <h2 className="text-center text-white text-2xl">
        Welcome to Expense App
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="text-center">
          <div className="mt-2">
            <input
              className="block w-70 rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 text-center "
              type="search"
              placeholder="Search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
              }}
            />
          </div>
          <div className="mt-2">
            <input
              id="expensedate"
              name="expensedate"
              type="date"
              autoComplete="expensedate"
              className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />
          </div>
          <div className="mt-2">
            <input
              id="expensetitle"
              name="expensetitle"
              type="text"
              placeholder="Enter Title"
              autoComplete="expensetitle"
              className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
          </div>
          <div className="mt-2">
            <input
              id="expenseamount"
              name="expenseamount"
              type="text"
              placeholder="Enter Amount"
              autoComplete="expenseamount"
              className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-gray-400 outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
          </div>
          <div className="mt-2">
            <select
              name="category"
              className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-gray-400 outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="">Select Category</option>
              <option value="EMI">EMI</option>
              <option value="Grossary">Grossary</option>
              <option value="Shopping">Shopping</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
            </select>
          </div>
          <button className="bg-green-500 rounded-md mt-1.5 w-50 p-0.5">
            Submit
          </button>
        </div>
      </form>

      <div className="m-3 text-center text-red-500 font-bold">{error}</div>

      <div>
        {searchRecord.map((item) => {
          return (
            <div
              key={item.id}
              className="flex justify-between items-center mt-3 text-white text-2xl border-2 p-3 rounded-2xl"
            >
              <div>
                <div>{new Date(item.date).getFullYear()}</div>
                <div>
                  {new Date(item.date).toLocaleString("en", {
                    month: "long",
                  })}
                </div>
                <div>{new Date(item.date).getDate()}</div>
              </div>
              <div>{item.title}</div>
              <div>{item.amount}</div>
              <div>{item.category}</div>
              <div>
                <button
                  className="text-white bg-red-500 border p-2 rounded-2xl"
                  onClick={() => deleteRecord(item.id)}
                >
                  Delete
                </button>
              </div>
              <div>
                <button
                  className="text-white bg-green-500 border p-2 rounded-2xl"
                  // onClick={() => updateRecord(item.id)}
                >
                  Update
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default Expenses;
