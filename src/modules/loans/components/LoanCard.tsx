import { useMemo, useState } from 'react';
import CircularProgress from '../../../components/ui/CircularProgress';
import { selectLoanDetails, selectLoanSchedule } from '../loanSelectors';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { addTransaction } from '../../accounts/accountSlice';
import { payEMI } from '../loanSlice';
import Button from '../../../components/ui/button/Button';
import ComponentCard from '../../../components/commons/ComponentCard';
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from '../../../components/ui/table';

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
      <div
        className={`relative rounded-2xl  overflow-hidden ${
          isClosed ? 'border border-success-500 ' : 'border border-brand-500 '
        }`}
      >
        {/* Header */}
        <div
          className={`flex justify-between items-center px-6 py-5 border-b ${
            isClosed ? ' border-success-500 ' : 'border-brand-500 '
          }`}
        >
          <h2 className="text-xl font-semibold text-gray-800">{loan.name}</h2>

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
        <div className="p-6 flex justify-between gap-8">
          {/* LEFT SIDE */}
          <div className="flex-1 space-y-5">
            {/* Financial Info */}
            <div className="grid grid-cols-2 gap-y-3 text-sm">
              <Info label="Principal Taken" value={loan.principalAmount} />
              <Info label="Total Payable" value={loan.totalPayable} />
              <Info label="Total Interest" value={loan.totalInterest} />
              <Info
                label="Principal Paid"
                value={loan.principalPaid}
                color="text-success-500"
              />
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
              {/* <button
                onClick={() =>
                  onViewScheduleTable(selectedLoanId ? null : loan.id)
                }
                className="bg-gray-900 text-white px-5 py-2 rounded-lg text-sm hover:bg-gray-800 transition"
              >
                View Schedule
              </button> */}

              <Button
                size="sm"
                variant="outline"
                outlineColor={
                  isClosed
                    ? 'border-success-500 text-success-700'
                    : 'border-brand-500 text-brand-500'
                }
                onClick={() =>
                  onViewScheduleTable(selectedLoanId ? null : loan.id)
                }
              >
                View Schedule
              </Button>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex flex-col items-center justify-center min-w-[160px]  rounded-xl p-4   ">
            <CircularProgress percentage={loan.progress} isClosed={isClosed} />
            <span className="text-xs text-gray-500 mt-2">Loan Completion</span>
          </div>
        </div>

        {/* ===== AMORTIZATION MODAL ===== */}
        {selectedLoan && (
          <div className="m-6">
            <ComponentCard
              title={`${selectedLoan.name} - Amortization Schedule`}
            >
              <div className={`max-h-[40vh] overflow-y-auto rounded-lg p-6`}>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableCell
                        isHeader
                        className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs"
                      >
                        Month
                      </TableCell>
                      <TableCell
                        isHeader
                        className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs"
                      >
                        EMI
                      </TableCell>
                      <TableCell
                        isHeader
                        className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs"
                      >
                        Principal
                      </TableCell>
                      <TableCell
                        isHeader
                        className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs"
                      >
                        Interest
                      </TableCell>
                      <TableCell
                        isHeader
                        className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs"
                      >
                        Status
                      </TableCell>
                      <TableCell
                        isHeader
                        className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs"
                      >
                        Action
                      </TableCell>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {schedule.map((row) => (
                      <TableRow key={row.monthIndex}>
                        <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm">
                          {row.monthIndex}
                        </TableCell>
                        <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm">
                          ₹{row.emi.toFixed(0)}
                        </TableCell>
                        <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm">
                          ₹{row.principal.toFixed(0)}
                        </TableCell>
                        <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm">
                          ₹{row.interest.toFixed(0)}
                        </TableCell>
                        <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm">
                          {row.isPaid ? (
                            <span className="text-green-600">Paid</span>
                          ) : (
                            <span className="text-yellow-600">Yet to Pay</span>
                          )}
                        </TableCell>
                        <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm">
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
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </ComponentCard>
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
  color,
}: {
  label: string;
  value: number;
  highlight?: boolean;
  color?: string;
}) {
  return (
    <div>
      <p className="text-gray-500">{label}</p>
      <p
        className={`font-semibold ${
          highlight ? 'text-red-600' : color ? color : 'text-gray-800'
        }`}
      >
        ₹{value.toLocaleString()}
      </p>
    </div>
  );
}
