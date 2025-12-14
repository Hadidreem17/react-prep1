import { useState } from "react";
import Count from "./Count";
import Button from "./Button";

const Counter = () => {
  const [count, setCount] = useState<number>(0);

  const addOne = () => {
    setCount(count + 1);
  };

  const feedback =
    count > 10 ? "It's higher than 10!" : "Keep counting...";

  return (
    <div>
      <Count count={count} />
      <Button onAdd={addOne} />
      <p>{feedback}</p>
    </div>
  );
};

export default Counter;
