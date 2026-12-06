import FormField from "./FormField";
import UnitToggle from "./UnitToggle";
import { formatRupeesTrimmed } from "../utils/format";
import { validateLoanAmount } from "../utils/validation";

export default function LoanForm({
  values,
  errors,
  onFieldChange,
  onTenureUnitChange,
  onSubmit,
  onReset,
}) {
  const { value: parsedAmount } = validateLoanAmount(values.loanAmount);

  return (
    <form className="card" onSubmit={onSubmit} noValidate>
      <h2 className="card-title">Loan details</h2>

      <FormField
        id="loanAmount"
        label="Loan amount"
        prefix="₹"
        placeholder="5,00,000"
        value={values.loanAmount}
        onChange={onFieldChange}
        error={errors.loanAmount}
        hint={parsedAmount === undefined ? undefined : formatRupeesTrimmed(parsedAmount)}
      />

      <FormField
        id="annualRate"
        label="Annual interest rate"
        suffix="%"
        placeholder="10"
        value={values.annualRate}
        onChange={onFieldChange}
        error={errors.annualRate}
        hint="Enter 0 for an interest-free loan."
      />

      <FormField
        id="tenure"
        label="Loan tenure"
        placeholder="5"
        value={values.tenure}
        onChange={onFieldChange}
        error={errors.tenure}
        hint="Up to 40 years (480 months)."
        trailing={
          <UnitToggle value={values.tenureUnit} onChange={onTenureUnitChange} />
        }
      />

      <div className="form-actions">
        <button type="submit" className="button button--primary">
          Calculate EMI
        </button>
        <button type="button" className="button button--secondary" onClick={onReset}>
          Reset
        </button>
      </div>
    </form>
  );
}
