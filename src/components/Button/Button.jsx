import "./Button.css";

const Button = ({ children, color = "primary", onClick }) => (
  <button onClick={onClick} className={`button ${color}`}>
    {children}
  </button>
);

export default Button;
