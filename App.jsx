

import React, { Component } from "react";

class SmartCounter extends Component {
  state = {
    count: 0,
    step: 1,
    min: 0,
    max: 20,
    message: "",
    warning: ""
  };

 handleIncrease = () => {

  if (this.state.count + this.state.step > this.state.max) {
    this.setState({
      message: "Maximum limit reached",
      warning: ""
    });
    return;
  }

  this.setState(
    {
      count: this.state.count + this.state.step,
      message: ""
    },
    this.checkWarning
  );
};



handleDecrease = () => {

  if (this.state.count - this.state.step < this.state.min) {
    this.setState({
      message: "Minimum limit reached",
      warning: ""
    });
    return;
  }

  this.setState(
    {
      count: this.state.count - this.state.step,
      message: ""
    },
    this.checkWarning
  );
};

 
  handleReset = () => {
    this.setState({
      count: 0,
      message: "",
      warning: ""
    });
  };

 
  handleStepChange = (e) => {
    const value = Number(e.target.value);

    if (value < 0) {
      this.setState({ message: "Step must be positive" });
    } else if (value === 0) {
      this.setState({ message: "Step cannot be zero" });
    } else if (value > 10) {
      this.setState({ message: "Step is too large" });
    } else {
      this.setState(
        {
          step: value,
          message: ""
        },
        this.checkWarning
      );
    }
  };


  checkWarning = () => {
    const { count, step, max } = this.state;

    if (count + step > max) {
      this.setState({ warning: "Next increase will exceed maximum." });
    } else {
      this.setState({ warning: "" });
    }
  };

  getColor = () => {
    const { count } = this.state;

    if (count === 0) return "gray";
    if (count <= 10) return "green";
    return "red";
  };

  render() {
    const { count, message, warning, step } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1 style={{ color: this.getColor() }}>{count}</h1>

        <button onClick={this.handleIncrease}>Increase</button>
        <button onClick={this.handleDecrease}>Decrease</button>
        <button onClick={this.handleReset}>Reset</button>

        <div style={{ marginTop: "20px" }}>
          <input
            type="number"
            value={step}
            onChange={this.handleStepChange}
          />
        </div>

        {message && <p style={{ color: "orange" }}>{message}</p>}
        {warning && <p style={{ color: "purple" }}>{warning}</p>}
      </div>
    );
  }
}

export default SmartCounter;