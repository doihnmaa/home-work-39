import { useState } from "react";

function StatefulComponent() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Stateful Component</h2>
      <p>Клікнули: {count} раз(ів)</p>
      <button onClick={() => setCount(count + 1)}>Натисни на мене</button>
    </div>
  );
}

export default StatefulComponent;
