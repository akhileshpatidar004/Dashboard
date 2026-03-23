import { useAppSelector } from '../../app/hooks';
import { selectLoanDetails } from './loanSelectors';
import { SummaryCard } from '../dashboard/SummaryCard';
import LoanCard from './components/LoanCard';
import { useState } from 'react';

export default function Loans() {
  const [activeTab, setActiveTab] = useState<'ACTIVE' | 'CLOSED'>('ACTIVE');
  const loans = useAppSelector(selectLoanDetails);
  const totalPrincipal = loans.reduce((sum, l) => sum + l.principalAmount, 0);
  const totalRemaining = loans.reduce((sum, l) => sum + l.remainingBalance, 0);
  const totalInterest = loans.reduce((sum, l) => sum + l.totalInterest, 0);
  const totalPrincipalPaid = loans.reduce((sum, l) => sum + l.principalPaid, 0);

  console.log(loans);

  const activeLoans = loans.filter((loan) => loan.status === 'ACTIVE');

  const closedLoans = loans.filter((loan) => loan.status === 'CLOSED');

  console.log(activeLoans, closedLoans);

  return (
    <div className="space-y-8">
      {/* <h1 className="text-xl font-semibold">Loans</h1> */}

      <div>
        <h1 className="text-2xl font-semibold text-gray-800">Loan Portfolio</h1>
        <p className="text-sm text-gray-500">
          Overview of all active and closed loans
        </p>
      </div>

      {/* ===== SUMMARY SECTION ===== */}
      {/* <div className="bg-gradient-to-r from-blue-400 to-indigo-600 rounded-2xl p-8 text-white shadow-lg"> */}
      <div className="border border-brand-500 bg-blue-light-50 rounded-2xl p-8 text-white">
        <div className="grid grid-cols-4 gap-6 ">
          <SummaryCard
            title="Total Principal Taken"
            value={totalPrincipal}
            color="red"
          />
          <SummaryCard
            title="Total Interest Payable"
            value={totalInterest}
            color="red"
          />
          <SummaryCard
            title="Principal Paid"
            value={totalPrincipalPaid}
            color="green"
          />
          <SummaryCard
            title="Total Remaining"
            value={totalRemaining}
            color="red"
          />
        </div>
      </div>

      <div className="flex gap-6 border-b">
        <TabButton
          label={`Active (${activeLoans.length})`}
          isActive={activeTab === 'ACTIVE'}
          onClick={() => setActiveTab('ACTIVE')}
        />

        <TabButton
          label={`Closed (${closedLoans.length})`}
          isActive={activeTab === 'CLOSED'}
          onClick={() => setActiveTab('CLOSED')}
        />
      </div>

      <div className="space-y-6 pt-1">
        {activeTab === 'ACTIVE' &&
          activeLoans.map((loan) => <LoanCard key={loan.id} loan={loan} />)}

        {activeTab === 'CLOSED' &&
          closedLoans.map((loan) => <LoanCard key={loan.id} loan={loan} />)}

        {activeTab === 'CLOSED' && closedLoans.length === 0 && (
          <EmptyState message="No closed loans yet." />
        )}
      </div>
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
      <div className="h-px bg-gray-200 flex-1 ml-4" />
    </div>
  );
}

function TabButton({
  label,
  isActive,
  onClick,
}: {
  label: string;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`relative pb-2 text-sm font-medium transition ${
        isActive ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
      }`}
    >
      {label}

      {isActive && (
        <span className="absolute left-0 bottom-0 h-0.5 w-full bg-blue-600 rounded-full" />
      )}
    </button>
  );
}
function EmptyState({ message }: { message: string }) {
  return (
    <div className="text-center py-12 text-gray-400 text-sm">{message}</div>
  );
}
