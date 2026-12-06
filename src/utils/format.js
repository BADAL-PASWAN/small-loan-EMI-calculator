const createRupeeFormatter = (minimumFractionDigits) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits,
    maximumFractionDigits: 2,
  });

const rupeesWithPaise = createRupeeFormatter(2);
const rupeesTrimmed = createRupeeFormatter(0);

export const formatRupees = (amount) => rupeesWithPaise.format(amount);

export const formatRupeesTrimmed = (amount) => rupeesTrimmed.format(amount);

export const formatPercent = (share) => `${share.toFixed(1)}%`;
