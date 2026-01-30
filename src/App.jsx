import Calculator from "./app/Calculator/Calculator";
import Disclaimer from "./app/Disclaimer/Disclaimer";
import FinancialYearSelect from "./app/FinancialYearSelect";
import Header from "./app/Header";
import TaxRateTableForFinancialYear from "./app/TaxRateTableForFinancialYear";
import "./App.css";

function App() {
  return (
    <div className="page">
      <div className="page-container">
        <Header />
        <FinancialYearSelect />
        <div className="main-grid">
          <TaxRateTableForFinancialYear />
          <Calculator />
        </div>
        <Disclaimer />
      </div>
    </div>
  );
}

export default App;
