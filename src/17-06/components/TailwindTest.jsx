import { useState } from "react";

const TailwindTest = () => {
  const [player, setPlayer] = useState(["virat", "sachin", "dhoni"]);

  const handleUser = () => {
    setPlayer([...new Set([...player, "Bomrah"])]);
  };

  //=========================================
  // const [user, setUser] = useState({
  //   name: "Virat",
  //   age: 36,
  //   address: {
  //     city: "pune",
  //     pincode: 411038,
  //     street: "Karve nagar",
  //   },
  // });

  // const handleUser = () => {
  //   setUser({
  //     ...user,
  //     address: {
  //       ...user.address,
  //       city: "Mumbai",
  //       street: "Narhegaon",
  //     },
  //   });
  // };

  return (
    <div className="">
      <h2 className="text-4xl text-center">Lets start with Tailwind CSs</h2>

      {/* <div className="text-center text-2xl bg-gray-400 m-1">
        {user.name} - {user.age} - {user.address.city} - {user.address.pincode}{" "}
        - {user.address.street}
      </div> */}

      <div className="text-center text-2xl bg-gray-400 m-1">
        {player.map((item) => {
          return <div>{item} </div>;
        })}
      </div>

      <div className="text-center">
        <button className="border-2 p-2 rounded-2xl w-50 " onClick={handleUser}>
          Click
        </button>
      </div>
    </div>
  );
};
export default TailwindTest;
