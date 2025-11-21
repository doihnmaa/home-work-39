import StatefulComponent from "./components/StatefulComponent";
import StatelessComponent from "./components/StatelessComponent";
import ClassComponent from "./components/ClassComponent";

function App() {
  return (
    <div>
      <h1>react project</h1>

      <StatefulComponent />
      <StatelessComponent message="Stateless компонент" />
      <ClassComponent />
    </div>
  );
}

export default App;
