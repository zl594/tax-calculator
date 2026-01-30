import "./Result.css";

const TAX_TABLE_FY_2010_19 = [
  { min: 0, max: 18200, rate: 0, base: 0 },
  { min: 18201, max: 45000, rate: 0.16, base: 0 },
  { min: 45001, max: 120000, rate: 0.3, base: 5422 },
  { min: 120001, max: 180000, rate: 0.37, base: 29467 },
  { min: 180001, max: Infinity, rate: 0.45, base: 51667 },
];

const TAX_TABLE_FY_2020_26 = [
  { min: 0, max: 20000, rate: 0, base: 0 },
  { min: 20001, max: 50000, rate: 0.15, base: 0 },
  { min: 50001, max: 130000, rate: 0.28, base: 4500 },
  { min: 130001, max: 200000, rate: 0.35, base: 26100 },
  { min: 200001, max: Infinity, rate: 0.45, base: 56100 },
];

const TAX_TABLE = {
  "FY2010-19": TAX_TABLE_FY_2010_19,
  "FY2020-26": TAX_TABLE_FY_2020_26,
};

const calculateTax = (taxTable, income) => {
  const bracket = taxTable.find(({ min, max }) => income >= min && income <= max);

  if (!bracket) {
    return undefined;
  }

  const tax = bracket.base + (income - bracket.min) * bracket.rate;

  return tax;
};

const Result = ({ financialYear, income }) => {
  const tax = calculateTax(TAX_TABLE[financialYear], income);

  if (tax === undefined) {
    return null;
  }

  const netIncome = income - tax;
  const effectiveTaxRate = (tax / income) * 100;

  return (
    <div className="calculator-results">
      <h3 className="calculator-results-title">Results</h3>
      <div className="calculator-row">
        <span>Taxable Income:</span>
        <span>{Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" }).format(income)}</span>
      </div>
      <div className="calculator-row">
        <span>Income Tax:</span>
        <span className="calculator-highlight">
          {Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" }).format(tax)}
        </span>
      </div>
      <div className="calculator-row calculator-row-total">
        <span>Net Income:</span>
        <span>{Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" }).format(netIncome)}</span>
      </div>
      <div className="calculator-row">
        <span>Effective Tax Rate:</span>
        <span>{effectiveTaxRate.toFixed(2)}%</span>
      </div>
    </div>
  );
};

export default Result;
