// The price, wherever /join and /join/realtor show it (Brandi Jo, Dec 31, 2026):
// $500 with a line through it, $79 for life, $500 starting January 1, 2028.
// $500 is the coming price, never a past one, so PRICE_NOTE always sits beside it.
// On January 1, 2028 this changes to $500 with new Stripe prices.
export const PRICE_NOTE = '$79 for life, while you stay. $500 a month starting January 1, 2028.';

export function StruckPrice({ className = '' }) {
  return (
    <>
      <s aria-hidden="true" className={`decoration-2 ${className}`}>$500</s>
      <span className="sr-only">$500 a month starting January 1, 2028. Now </span>
    </>
  );
}
