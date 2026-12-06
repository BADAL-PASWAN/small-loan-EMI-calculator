export function calculateEmi({ principal, annualRate, months }) {
  const monthlyRate = annualRate / 12 / 100;

  const emi =
    monthlyRate === 0
      ? principal / months
      : (principal * monthlyRate * (1 + monthlyRate) ** months) /
        ((1 + monthlyRate) ** months - 1);

  const totalPayment = emi * months;
  const totalInterest = Math.max(totalPayment - principal, 0);

  return { principal, months, emi, totalPayment, totalInterest };
}
