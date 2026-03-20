import { createSelector } from '@reduxjs/toolkit';
import { type RootState } from '../../app/store';
// import {
//   calculateTotalPayable,
//   calculateTotalInterest,
//   calculatePrincipalPaid,
//   calculateLoanProgress,
// } from '../../utils/loanCalculations';
import { generateAmortizationSchedule } from '../../utils/amortization';
import { getMonthDifference } from '../../utils/dateUtils';

const selectLoans = (state: RootState) => state.loans.list;

export const selectLoanDetails = createSelector(
  [(state: RootState) => state.loans],
  (loanState) =>
    loanState.list.map((loan) => {
      const schedule = generateAmortizationSchedule(
        loan.principalAmount,
        loan.interestRate,
        loan.tenureMonths,
      );

      const totalPayable = schedule.reduce((sum, s) => sum + s.emi, 0);

      const totalInterest = schedule.reduce((sum, s) => sum + s.interest, 0);

      const principalPaid = loan.principalAmount - loan.remainingBalance;

      // 🔥 CLOSED override
      if (loan.status === 'CLOSED') {
        return {
          ...loan,
          totalPayable,
          totalInterest,
          principalPaid: loan.principalAmount,
          interestPaid: totalInterest,
          paidEMICount: loan.tenureMonths,
          remainingTenure: 0,
          progress: 100,
        };
      }

      const today = new Date();
      const monthsElapsed = getMonthDifference(loan.startDate, today);

      // Count paid EMIs using history + timeline
      const paidEntries = schedule.filter((entry) => {
        const manuallyPaid = loanState.emiHistory.some(
          (e) => e.loanId === loan.id && e.monthIndex === entry.monthIndex,
        );

        const autoPaid = entry.monthIndex <= monthsElapsed;

        return manuallyPaid || autoPaid;
      });

      const paidEMICount = paidEntries.length;

      const interestPaid = paidEntries.reduce((sum, s) => sum + s.interest, 0);

      const remainingTenure = loan.tenureMonths - paidEMICount;

      const progress = (principalPaid / loan.principalAmount) * 100;

      return {
        ...loan,
        totalPayable,
        totalInterest,
        principalPaid,
        interestPaid,
        paidEMICount,
        remainingTenure: remainingTenure > 0 ? remainingTenure : 0,
        progress: progress > 100 ? 100 : progress,
      };
    }),
);

export const selectLoanSchedule = (loanId: string) =>
  createSelector([(state: RootState) => state.loans], (loanState) => {
    const loan = loanState.list.find((l) => l.id === loanId);
    if (!loan) return [];

    const schedule = generateAmortizationSchedule(
      loan.principalAmount,
      loan.interestRate,
      loan.tenureMonths,
    );

    // 🔥 If loan is CLOSED → everything paid
    if (loan.status === 'CLOSED') {
      return schedule.map((entry) => ({
        ...entry,
        isPaid: true,
      }));
    }

    const today = new Date();
    const monthsElapsed = getMonthDifference(loan.startDate, today);

    return schedule.map((entry) => {
      const manuallyPaid = loanState.emiHistory.some(
        (e) => e.loanId === loanId && e.monthIndex === entry.monthIndex,
      );

      const autoPaid = entry.monthIndex <= monthsElapsed;

      return {
        ...entry,
        isPaid: manuallyPaid || autoPaid,
      };
    });
  });
