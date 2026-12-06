const NUMERIC_PATTERN = /^-?(\d+\.?\d*|\.\d+)$/;

const MAX_LOAN_AMOUNT = 1_000_000_000;
const MAX_ANNUAL_RATE = 100;
const MAX_TENURE_MONTHS = 480;

function readNumber(rawValue, emptyMessage) {
  const text = rawValue.trim().replace(/,/g, "");

  if (text === "") {
    return { error: emptyMessage };
  }

  if (!NUMERIC_PATTERN.test(text)) {
    return { error: "Enter a valid number, such as 500000 or 7.5." };
  }

  return { value: Number(text) };
}

export function validateLoanAmount(rawValue) {
  const { value, error } = readNumber(rawValue, "Enter the loan amount.");

  if (error) {
    return { error };
  }
  if (value <= 0) {
    return { error: "Loan amount must be greater than zero." };
  }
  if (value > MAX_LOAN_AMOUNT) {
    return { error: "Loan amount cannot exceed ₹100 crore." };
  }

  return { value };
}

function validateAnnualRate(rawValue) {
  const { value, error } = readNumber(rawValue, "Enter the annual interest rate.");

  if (error) {
    return { error };
  }
  if (value < 0) {
    return { error: "Interest rate cannot be negative." };
  }
  if (value > MAX_ANNUAL_RATE) {
    return { error: "Interest rate cannot exceed 100%." };
  }

  return { value };
}

export function validateTenure(rawValue, unit) {
  const { value, error } = readNumber(rawValue, "Enter the loan tenure.");

  if (error) {
    return { error };
  }
  if (value <= 0) {
    return { error: "Tenure must be greater than zero." };
  }

  const months = unit === "years" ? Math.round(value * 12) : value;

  if (!Number.isInteger(months)) {
    return { error: "Tenure in months must be a whole number." };
  }
  if (months < 1) {
    return { error: "Tenure must be at least 1 month." };
  }
  if (months > MAX_TENURE_MONTHS) {
    return { error: "Tenure cannot exceed 40 years (480 months)." };
  }

  return { value: months };
}

export function validateLoanForm({ loanAmount, annualRate, tenure, tenureUnit }) {
  const amount = validateLoanAmount(loanAmount);
  const rate = validateAnnualRate(annualRate);
  const term = validateTenure(tenure, tenureUnit);

  const errors = {};
  if (amount.error) errors.loanAmount = amount.error;
  if (rate.error) errors.annualRate = rate.error;
  if (term.error) errors.tenure = term.error;

  if (Object.keys(errors).length > 0) {
    return { errors, loan: null };
  }

  return {
    errors,
    loan: { principal: amount.value, annualRate: rate.value, months: term.value },
  };
}
