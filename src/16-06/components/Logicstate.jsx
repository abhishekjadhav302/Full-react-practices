import { useState } from "react";

const Logicstate = () => {
  const [fruits, setFruits] = useState(["banana", "apple", "orange"]);

  const add = () => {
    setFruits([...fruits, "Mango"]);
  };

  return (
    <div>
      <h2>Hello react</h2>
      <ul>
        {fruits.map((item) => {
          return <li>{item}</li>;
        })}
      </ul>

      <button onClick={add}>add</button>
    </div>
  );
};
export default Logicstate;
