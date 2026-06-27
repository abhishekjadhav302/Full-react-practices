import "./Counter.css";
import { useState } from "react";

const Counter = () => {
  const [cart, setCart] = useState(0);

  const increment = () => {
    // setCart(cart + 1);

    // proper way to update the state is below
    setCart((prev) => {
      return prev + 1;
    });
  };

  const decrement = () => {
    if (cart > 0) {
      setCart(cart - 1);
    }
  };

  return (
    <div className="cart">
      <h1>Add to cart</h1>
      <div className="btngroup">
        <button className="increment" onClick={increment}>
          +
        </button>
        <button className="cartValue">{cart}</button>
        <button className="decrement" onClick={decrement}>
          -
        </button>
      </div>
    </div>
  );
};
export default Counter;
