import { useState } from "react";
import LoanForm from "./components/LoanForm";
import ResultsPanel from "./components/ResultsPanel";
import { calculateEmi } from "./utils/emi";
import { validateLoanForm, validateTenure } from "./utils/validation";
import "./App.css";

const INITIAL_VALUES = {
  loanAmount: "",
  annualRate: "",
  tenure: "",
  tenureUnit: "years",
};

const formatTenure = (months, unit) =>
  String(unit === "years" ? Number((months / 12).toFixed(2)) : months);

export default function App() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setResult(null);
  };

  const handleTenureUnitChange = (tenureUnit) => {
    if (tenureUnit === values.tenureUnit) {
      return;
    }

    const { value: months } = validateTenure(values.tenure, values.tenureUnit);
    const tenure =
      months === undefined ? values.tenure : formatTenure(months, tenureUnit);

    setValues((current) => ({ ...current, tenure, tenureUnit }));
    setErrors((current) => ({ ...current, tenure: undefined }));
    setResult(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const { errors: validationErrors, loan } = validateLoanForm(values);
    setErrors(validationErrors);

    if (!loan) {
      const [firstInvalidField] = Object.keys(validationErrors);
      event.currentTarget.elements[firstInvalidField]?.focus();
      setResult(null);
      return;
    }

    setResult(calculateEmi(loan));
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setResult(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Loan EMI Calculator</h1>
        <p>Estimate your monthly instalment, total interest and total repayment.</p>
      </header>

      <main className="layout">
        <LoanForm
          values={values}
          errors={errors}
          onFieldChange={handleFieldChange}
          onTenureUnitChange={handleTenureUnitChange}
          onSubmit={handleSubmit}
          onReset={handleReset}
        />
        <ResultsPanel result={result} />
      </main>
    </div>
  );
}
