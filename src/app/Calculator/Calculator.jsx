import Form from "./components/Form/Form";
import Result from "./components/Result/Result";
import "./Calculator.css";

const Calculator = () => (
  <div className="calculator-card">
    <h2 className="calculator-title">Calculate Tax</h2>
    <Form />
    <Result />
  </div>
);

export default Calculator;
