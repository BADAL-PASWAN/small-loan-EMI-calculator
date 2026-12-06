# Loan EMI Calculator

A responsive, production-ready Loan EMI Calculator built with React and Vite. Enter a loan amount, an annual interest rate and a tenure to see the monthly EMI, total interest and total repayment in Indian Rupees.

## Project Overview

The application calculates the Equated Monthly Instalment (EMI) of a loan using the standard reducing-balance formula. Results are displayed in a clear repayment summary with the Monthly EMI as the primary figure, followed by the principal, total interest and total payment. All amounts use Indian number formatting (for example, ₹5,00,000.00).

The project is intentionally small and dependency-light: it uses React and Vite only, with plain CSS for styling.

## Features

- Monthly EMI, total interest payable, total payment and principal loan amount.
- Tenure entry in years or months, with automatic conversion when the unit is switched.
- Correct handling of zero-interest loans.
- Inline validation with clear messages for empty, invalid, zero, negative and out-of-range values.
- Indian number grouping (lakhs and crores) and the ₹ currency symbol.
- Live formatted preview of the loan amount as it is typed (for example, `500000` shows ₹5,00,000).
- Visual split between principal and interest in the total payment.
- Calculate EMI and Reset buttons; pressing Enter in any field also calculates.
- Responsive layout for desktop, tablet and mobile.
- Keyboard accessible, with visible focus states and ARIA attributes on form fields and results.

## Technology Stack

- React 19 (functional components and hooks)
- JavaScript (ES6+)
- Vite
- CSS3

## EMI Calculation Formula

```
EMI = [P × R × (1 + R)^N] / [(1 + R)^N − 1]
```

| Symbol | Meaning                                         |
| ------ | ----------------------------------------------- |
| P      | Principal loan amount                           |
| R      | Monthly interest rate = annual rate ÷ 12 ÷ 100  |
| N      | Total number of monthly instalments             |

Derived values:

```
Total Payment  = EMI × N
Total Interest = Total Payment − P
```

For zero-interest loans the formula is undefined (it divides by zero), so the calculator uses:

```
EMI = P ÷ N
```

## Project Folder Structure

```
loan-emi-calculator/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── FormField.jsx
│   │   ├── LoanForm.jsx
│   │   ├── ResultsPanel.jsx
│   │   └── UnitToggle.jsx
│   ├── utils/
│   │   ├── emi.js
│   │   ├── format.js
│   │   └── validation.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

- `components/` holds the presentational components.
- `utils/emi.js` contains the calculation logic, `utils/validation.js` the input validation, and `utils/format.js` the Indian currency formatting.
- `App.jsx` owns the form state and connects validation, calculation and display.

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later (the LTS version is recommended)
- npm (included with Node.js)

Check your versions:

```bash
node -v
npm -v
```

## Installation

```bash
git clone <your-repository-url>
cd loan-emi-calculator
npm install
```

If you downloaded the project as a ZIP file, extract it, open a terminal inside the `loan-emi-calculator` folder and run `npm install`.

## Running the Application Locally

```bash
npm run dev
```

Open the address shown in the terminal (by default `http://localhost:5173`) in your browser.

## Building for Production

```bash
npm run build
```

The optimised output is generated in the `dist/` folder. To preview the production build locally:

```bash
npm run preview
```

## Validation Details

| Field                | Rule                                                      |
| -------------------- | --------------------------------------------------------- |
| Loan amount          | Required; must be a valid number greater than zero; up to ₹100 crore |
| Annual interest rate | Required; must be a valid number; cannot be negative; up to 100%     |
| Loan tenure          | Required; must be a valid number greater than zero; at least 1 month and up to 40 years (480 months) |

Additional behaviour:

- Tenure in months must be a whole number. Tenure in years may be fractional (for example, 2.5 years is 30 months) and is rounded to the nearest whole month.
- Commas in numbers are accepted (for example, `5,00,000`). Letters, symbols and scientific notation such as `1e5` are rejected.
- An interest rate of `0` is valid and calculated as an interest-free loan.
- Errors appear beneath the affected field, and focus moves to the first invalid field when the form is submitted.
- An error clears as soon as the user edits that field. Results are cleared whenever an input changes, so the summary always matches the values shown.

## Example Calculation

| Input                | Value      |
| -------------------- | ---------- |
| Loan amount          | ₹5,00,000  |
| Annual interest rate | 10%        |
| Tenure               | 5 years    |

Working:

```
P = 500000
R = 10 ÷ 12 ÷ 100 = 0.0083333…
N = 5 × 12 = 60
(1 + R)^N = 1.6453089…

EMI = [500000 × 0.0083333 × 1.6453089] ÷ [1.6453089 − 1]
    = ₹10,623.52
```

| Result                 | Value        |
| ---------------------- | ------------ |
| Monthly EMI            | ₹10,623.52   |
| Total interest payable | ₹1,37,411.34 |
| Total payment          | ₹6,37,411.34 |

The total is calculated from the unrounded EMI (10,623.5224 × 60). Multiplying the rounded EMI of ₹10,623.52 by 60 gives ₹6,37,411.20, a difference of 14 paise that comes only from rounding the displayed EMI.

## Author

**Badal Paswan**
