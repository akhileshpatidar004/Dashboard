import { NavLink } from 'react-router-dom';

const navItems = [
  { name: 'Dashboard', path: '/' },
  { name: 'Transactions', path: '/transactions' },
  { name: 'Accounts', path: '/accounts' },
  { name: 'Loans', path: '/loans' },
  { name: 'Recurring', path: '/recurring' },
  { name: 'Reports', path: '/reports' },
  { name: 'Profile', path: '/profile' },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow-md fixed top-0 left-0 h-screen">
      <div className="pl-6 pr-6 pt-4 pb-4 text-2xl font-bold border-b">
        In & Out
      </div>

      <nav className="mt-4 flex flex-col">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `px-6 py-3 text-sm font-medium ${
                isActive
                  ? 'bg-blue-100 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}