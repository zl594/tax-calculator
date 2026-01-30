import Calculator from "./app/Calculator/Calculator";
import Disclaimer from "./app/Disclaimer/Disclaimer";
import FinancialYearSelect from "./app/FinancialYearSelect";
import Header from "./app/Header";
import TaxRateTableForFinancialYear from "./app/TaxRateTableForFinancialYear";
import "./App.css";
import { useState } from "react";

function App() {
  const [financialYear, setFinancialYear] = useState("FY2010-19");

  return (
    <div className="page">
      <div className="page-container">
        <Header />
        <FinancialYearSelect financialYear={financialYear} onFinancialYearClick={(value) => setFinancialYear(value)} />
        <div className="main-grid">
          <TaxRateTableForFinancialYear financialYear={financialYear} />
          <Calculator financialYear={financialYear} />
        </div>
        <Disclaimer />
      </div>
    </div>
  );
}

export default App;
