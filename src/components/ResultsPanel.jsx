import { formatPercent, formatRupees } from "../utils/format";

export default function ResultsPanel({ result }) {
  return (
    <section className="card" aria-labelledby="results-title" aria-live="polite">
      <h2 className="card-title" id="results-title">
        Repayment summary
      </h2>

      {result ? <ResultsBreakdown result={result} /> : <EmptyResults />}
    </section>
  );
}

function EmptyResults() {
  return (
    <p className="results-empty">
      Enter your loan details and select Calculate EMI to see your repayment summary.
    </p>
  );
}

function ResultsBreakdown({ result }) {
  const { principal, months, emi, totalInterest, totalPayment } = result;
  const interestShare = (totalInterest / totalPayment) * 100;
  const principalShare = 100 - interestShare;

  return (
    <>
      <div className="emi-highlight">
        <span className="emi-highlight__label">Monthly EMI</span>
        <span className="emi-highlight__value">{formatRupees(emi)}</span>
        <span className="emi-highlight__note">
          Payable every month for {months} {months === 1 ? "month" : "months"}
        </span>
      </div>

      <div className="split-bar" aria-hidden="true">
        <span className="split-bar__principal" style={{ width: `${principalShare}%` }} />
        <span className="split-bar__interest" style={{ width: `${interestShare}%` }} />
      </div>

      <dl className="breakdown">
        <div className="breakdown__row breakdown__row--principal">
          <dt>
            Principal loan amount
            <span className="breakdown__share">
              {formatPercent(principalShare)} of total payment
            </span>
          </dt>
          <dd>{formatRupees(principal)}</dd>
        </div>
        <div className="breakdown__row breakdown__row--interest">
          <dt>
            Total interest payable
            <span className="breakdown__share">
              {formatPercent(interestShare)} of total payment
            </span>
          </dt>
          <dd>{formatRupees(totalInterest)}</dd>
        </div>
        <div className="breakdown__row breakdown__row--total">
          <dt>Total payment</dt>
          <dd>{formatRupees(totalPayment)}</dd>
        </div>
      </dl>
    </>
  );
}
