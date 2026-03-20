export function calculateTotalPayable(
  emi: number,
  tenureMonths: number,
) {
  return emi * tenureMonths;
}

export function calculateTotalInterest(
  totalPayable: number,
  principal: number,
) {
  return totalPayable - principal;
}

export function calculatePrincipalPaid(
  principal: number,
  remaining: number,
) {
  return principal - remaining;
}

export function calculateLoanProgress(
  principal: number,
  remaining: number,
) {
  const paid = principal - remaining;
  return (paid / principal) * 100;
}