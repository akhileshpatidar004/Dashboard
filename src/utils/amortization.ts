export interface AmortizationEntry {
  month: number;
  emi: number;
  interest: number;
  principal: number;
  remainingBalance: number;
}

export function generateAmortizationSchedule(
  principal: number,
  annualRate: number,
  tenureMonths: number,
) {
  const monthlyRate = annualRate / 12 / 100;
  const emi =
    (principal *
      monthlyRate *
      Math.pow(1 + monthlyRate, tenureMonths)) /
    (Math.pow(1 + monthlyRate, tenureMonths) - 1);

  const schedule = [];

  let remaining = principal;

  for (let month = 1; month <= tenureMonths; month++) {
    const interest = remaining * monthlyRate;
    const principalComponent = emi - interest;

    remaining -= principalComponent;

    schedule.push({
      monthIndex: month,
      emi,
      interest,
      principal: principalComponent,
      remainingBalance: remaining > 0 ? remaining : 0,
    });
  }

  return schedule;
}