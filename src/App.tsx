import { useState } from "react";

// components
import Counter from "./components/Counter";

const App = () => {
  const [count, setCount] = useState<number>(0);

  const counterAdd = (): number => {
    if (count >= 0) setCount(count + 1);
    return count;
  };
  const counterSubtraction = (): number => {
    if (count === 0) return count;
    else if (count > 0) setCount(count - 1);
    return count;
  };

  return (
    <div>
      <Counter count={count} />
      <div className="d-flex justify-content-center gap-5">
        <button
          onClick={counterAdd}
          className="fs-1 border-0 rounded-2 p-2 btn btn-outline-success"
        >
          +
        </button>
        <button
          onClick={counterSubtraction}
          className="fs-1 border-0 rounded-2 p-2 btn btn-outline-danger"
        >
          -
        </button>
      </div>
    </div>
  );
};

export default App;
