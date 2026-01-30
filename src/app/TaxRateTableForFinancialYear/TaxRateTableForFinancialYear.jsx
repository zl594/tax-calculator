import "./TaxRateTableForFinancialYear.css";

const TaxRateTableForFinancialYear = () => (
  <div className="tax-card">
    <h2 className="tax-title">Tax Rates - FY 2010-19</h2>
    <div className="tax-table-wrapper">
      <table className="tax-table">
        <thead>
          <tr>
            <th>Taxable Income</th>
            <th>Tax Rate</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>$0.00 - $18,200.00</td>
            <td>Nil</td>
          </tr>
          <tr>
            <td>$18,201.00 - $45,000.00</td>
            <td>19.0%</td>
          </tr>
          <tr>
            <td>$45,001.00 - $120,000.00</td>
            <td>32.5% + $5,092.00</td>
          </tr>
          <tr>
            <td>$120,001.00 - $180,000.00</td>
            <td>37.0% + $29,467.00</td>
          </tr>
          <tr>
            <td>$180,001.00 and above</td>
            <td>45.0% + $51,667.00</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

export default TaxRateTableForFinancialYear;
