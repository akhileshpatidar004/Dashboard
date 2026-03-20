import { useMemo, useState } from 'react';
import CircularProgress from '../../../components/ui/CircularProgress';
import { selectLoanDetails, selectLoanSchedule } from '../loanSelectors';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { addTransaction } from '../../accounts/accountSlice';
import { payEMI } from '../loanSlice';

interface LoanCardProps {
  loan: {
    id: string;
    name: string;
    principalAmount: number;
    totalPayable: number;
    totalInterest: number;
    principalPaid: number;
    remainingBalance: number;
    startDate: string;
    tenureMonths: number;
    remainingTenure: number;
    interestRate: number;
    progress: number;
    status: 'ACTIVE' | 'CLOSED';
  };
}

export default function LoanCard({ loan }: LoanCardProps) {
  const dispatch = useAppDispatch();
  const isClosed = loan.status === 'CLOSED';
  const loans = useAppSelector(selectLoanDetails);
  const [selectedLoanId, setSelectedLoanId] = useState<string | null>(null);
  const selectedLoan = loans.find((l) => l.id === selectedLoanId);

  const scheduleSelector = useMemo(() => {
    if (!selectedLoanId) return null;
    return selectLoanSchedule(selectedLoanId);
  }, [selectedLoanId]);

  const schedule = useAppSelector((state) =>
    scheduleSelector ? scheduleSelector(state) : [],
  );

  const handlePayEMIForMonth = (loanId: string, monthIndex: number) => {
    const scheduleEntry = schedule.find((s) => s.monthIndex === monthIndex);
    if (!scheduleEntry) return;

    const txId = crypto.randomUUID();
    const today = new Date().toISOString().slice(0, 10);

    // 1️⃣ Add transaction
    dispatch(
      addTransaction({
        id: txId,
        accountId: 'acc1',
        type: 'EXPENSE',
        category: 'EMI Payment',
        amount: scheduleEntry.emi,
        transactionDate: today,
      }),
    );

    // 2️⃣ Update loan (reduce principal only)
    dispatch(
      payEMI({
        loanId,
        monthIndex,
        transactionId: txId,
        principalComponent: scheduleEntry.principal,
      }),
    );
  };

  const onViewScheduleTable = (id: string | null) => {
    if (!selectedLoanId) {
      setSelectedLoanId(id);
    } else {
      setSelectedLoanId(null);
    }
  };

  return (
    <div>
      <div className="relative bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
        {/* Gradient Top Strip */}
        <div
          className={`h-2 ${
            isClosed
              ? 'bg-gradient-to-r from-green-400 to-emerald-600'
              : 'bg-gradient-to-r from-blue-400 to-indigo-600'
          }`}
        />

        <div className="p-6 flex justify-between gap-8">
          {/* LEFT SIDE */}
          <div className="flex-1 space-y-5">
            {/* Header */}
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-800">
                {loan.name}
              </h2>

              <span
                className={`px-3 py-1 text-xs font-semibold rounded-full ${
                  isClosed
                    ? 'bg-green-100 text-green-700'
                    : 'bg-blue-100 text-blue-700'
                }`}
              >
                {loan.status}
              </span>
            </div>

            {/* Financial Info */}
            <div className="grid grid-cols-2 gap-y-3 text-sm">
              <Info label="Principal Taken" value={loan.principalAmount} />
              <Info label="Total Payable" value={loan.totalPayable} />
              <Info label="Total Interest" value={loan.totalInterest} />
              <Info label="Principal Paid" value={loan.principalPaid} />
              <Info
                label="Remaining Balance"
                value={loan.remainingBalance}
                highlight
              />
            </div>

            {/* Meta Details */}
            <div className="flex gap-6 text-xs text-gray-500 pt-2 border-t">
              <span>Start: {loan.startDate}</span>
              <span>Tenure: {loan.tenureMonths}m</span>
              <span>Remaining Tenure: {loan.remainingTenure}m</span>
              <span>Rate: {loan.interestRate}%</span>
            </div>

            {/* Button */}
            <div className="pt-2">
              <button
                onClick={() =>
                  onViewScheduleTable(selectedLoanId ? null : loan.id)
                }
                className="bg-gray-900 text-white px-5 py-2 rounded-lg text-sm hover:bg-gray-800 transition"
              >
                View Schedule
              </button>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex flex-col items-center justify-center min-w-[160px] bg-gray-50 rounded-xl p-4">
            <CircularProgress percentage={loan.progress} />
            <span className="text-xs text-gray-500 mt-2">Loan Completion</span>
          </div>
        </div>

        {/* ===== AMORTIZATION MODAL ===== */}
        {selectedLoan && (
          <div className="-mt-5 mb-5">
            <div className="bg-white max-h-[40vh] overflow-y-auto rounded-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">
                  {selectedLoan.name} - Amortization Schedule
                </h2>
              </div>

              <table className="w-full text-sm">
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>EMI</th>
                    <th>Principal</th>
                    <th>Interest</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {schedule.map((row) => (
                    <tr key={row.monthIndex}>
                      <td>{row.monthIndex}</td>
                      <td>₹{row.emi.toFixed(0)}</td>
                      <td>₹{row.principal.toFixed(0)}</td>
                      <td>₹{row.interest.toFixed(0)}</td>
                      <td>
                        {row.isPaid ? (
                          <span className="text-green-600">Paid</span>
                        ) : (
                          <span className="text-yellow-600">Yet to Pay</span>
                        )}
                      </td>
                      <td>
                        {!row.isPaid && selectedLoan.status === 'ACTIVE' && (
                          <button
                            onClick={() =>
                              handlePayEMIForMonth(
                                selectedLoan.id,
                                row.monthIndex,
                              )
                            }
                            className="text-blue-600"
                          >
                            Pay
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* Reusable Info Row */
function Info({
  label,
  value,
  highlight,
}: {
  label: string;
  value: number;
  highlight?: boolean;
}) {
  return (
    <div>
      <p className="text-gray-500">{label}</p>
      <p
        className={`font-semibold ${
          highlight ? 'text-red-600' : 'text-gray-800'
        }`}
      >
        ₹{value.toLocaleString()}
      </p>
    </div>
  );
}
