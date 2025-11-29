import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  handleAdd = () => {
    const newCount = this.state.count + 5;
    if (newCount > 50) return;
    this.setState({ count: newCount });
  };

  handleSubtract = () => {
    const newCount = this.state.count - 5;
    if (newCount < 0) {
      this.setState({ count: 0 });
    } else {
      this.setState({ count: newCount });
    }
  };

  render() {
    return (
      <div className="container">
        <h1 key={this.state.count}>Результат: {this.state.count}</h1>
        <div className="buttons">
          <button onClick={this.handleAdd}>+5</button>
          <button onClick={this.handleSubtract}>-5</button>
        </div>
      </div>
    );
  }
}

export default App;
