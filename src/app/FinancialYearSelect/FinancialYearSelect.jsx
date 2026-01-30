import { useState } from "react";
import Button from "../../components/Button";
import Card from "../../components/Card";
import "./FinancialYearSelect.css";

const FinancialYearSelect = ({ financialYear, onFinancialYearClick }) => {
  return (
    <div className="financial-year-container">
      <Card>
        <p className="financial-year-label">Select Financial year</p>
        <div className="financial-year-buttons">
          <Button
            onClick={() => {
              onFinancialYearClick("FY2010-19");
            }}
            color={financialYear === "FY2010-19" ? "primary" : "muted"}
          >
            FY 2010-19
          </Button>
          <Button
            onClick={() => {
              onFinancialYearClick("FY2020-26");
            }}
            color={financialYear === "FY2020-26" ? "primary" : "muted"}
          >
            FY 2020-26
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default FinancialYearSelect;
