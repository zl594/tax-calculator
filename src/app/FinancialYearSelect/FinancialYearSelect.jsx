import "./FinancialYearSelect.css";

const FinancialYearSelect = () => (
  <div className="financial-year-card">
    <p className="financial-year-label">Select Financial year</p>
    <div className="financial-year-buttons">
      <button className="financial-year-button is-active" type="button">
        FY10-19
      </button>
      <button className="financial-year-button" type="button">
        FY20-26
      </button>
    </div>
  </div>
);

export default FinancialYearSelect;
