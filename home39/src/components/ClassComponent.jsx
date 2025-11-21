import { Component } from "react";

class ClassComponent extends Component {
  constructor() {
    super();
    this.state = { count: 0 };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <h2>Class Component</h2>
        <p>Клікнули: {this.state.count} раз(ів)</p>
        <button onClick={this.increment}>Клікни мене</button>
      </div>
    );
  }
}

export default ClassComponent;
