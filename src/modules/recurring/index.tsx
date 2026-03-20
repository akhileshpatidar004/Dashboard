import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { markRecurringPaid } from './recurringSlice';
import { addTransaction } from '../../modules/transactions/transactionSlice';
import { payEMI } from '../../modules/loans/loanSlice';
import { selectLoanSchedule } from '../../modules/loans/loanSelectors';
import { type RootState } from '../../app/store';

export default function Recurring() {
  const dispatch = useAppDispatch();

  const recurringList = useAppSelector(
    (state: RootState) => state.recurring.list,
  );

  const loans = useAppSelector(
    (state: RootState) => state.loans.list,
  );

  const handleMarkPaid = (id: string) => {
    const recurring = recurringList.find((r) => r.id === id);
    if (!recurring) return;

    const today = new Date().toISOString().slice(0, 10);
    const txId = crypto.randomUUID();

    // 🔥 Add transaction
    dispatch(
      addTransaction({
        id: txId,
        accountId: 'acc1',
        type: 'EXPENSE',
        category: recurring.name,
        amount: recurring.amount,
        transactionDate: today,
      }),
    );

    // 🔥 If EMI — handle via amortization schedule
    if (recurring.type === 'EMI' && recurring.loanId) {
      const loan = loans.find(
        (l) => l.id === recurring.loanId,
      );
      if (!loan) return;

      const scheduleSelector = selectLoanSchedule(
        recurring.loanId,
      );

      const schedule = scheduleSelector({
        loans: {
          list: loans,
          emiHistory: (window as any).store?.getState()
            .loans.emiHistory,
        },
      } as any);

      // Find next unpaid EMI
      const nextUnpaid = schedule.find(
        (row: any) => !row.isPaid,
      );

      if (!nextUnpaid) return;

      dispatch(
        payEMI({
          loanId: loan.id,
          monthIndex: nextUnpaid.monthIndex,
          transactionId: txId,
          principalComponent: nextUnpaid.principal,
        }),
      );
    }

    // 🔥 Move recurring next due date
    dispatch(markRecurringPaid(id));
  };

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">
        Recurring Payments
      </h1>

      <div className="bg-white shadow rounded-lg p-6">
        <ul className="space-y-4">
          {recurringList.map((item) => (
            <li
              key={item.id}
              className="flex justify-between items-center border-b pb-3 last:border-none"
            >
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-xs text-gray-500">
                  Next Due: {item.nextDueDate}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <span className="font-semibold text-red-600">
                  ₹{item.amount.toLocaleString()}
                </span>

                <button
                  onClick={() =>
                    handleMarkPaid(item.id)
                  }
                  className="bg-blue-600 text-white px-4 py-1.5 rounded-md text-sm hover:bg-blue-700"
                >
                  Mark as Paid
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}