import { Routes, Route } from 'react-router-dom';
import AppLayout from '../layout/AppLayout';
import Dashboard from '../modules/dashboard';
import Transactions from '../modules/transactions';
import Loans from '../modules/loans';
import Reports from '../modules/reports';
import Signin from '../modules/auth/Signin';
import Signup from '../modules/auth/Signup';
import UserProfile from '../modules/profile/UserProfile';
import Alerts from '../pages/UiElements/Alerts';
import Avatars from '../pages/UiElements/Avatars';
import Badges from '../pages/UiElements/Badges';
import Buttons from '../pages/UiElements/Buttons';
import FormElements from '../pages/Forms/FormElements';
import BasicTables from '../pages/Tables/BasicTables';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/transactions" element={<Transactions />} />
        {/* <Route path="/accounts" element={<Accounts />} /> */}
        <Route path="/loans" element={<Loans />} />
        {/* <Route path="/recurring" element={<Recurring />} /> */}
        <Route path="/reports" element={<Reports />} />

        <Route path="/profile" element={<UserProfile />} />
        <Route path="/calendar" element={<UserProfile />} />
        <Route path="/form-elements" element={<FormElements />} />
        <Route path="/tables" element={<BasicTables />} />

        <Route path="/alerts" element={<Alerts />} />
        <Route path="/avatars" element={<Avatars />} />
        <Route path="/badge" element={<Badges />} />
        <Route path="/buttons" element={<Buttons />} />
        <Route path="/images" element={<UserProfile />} />
        <Route path="/videos" element={<UserProfile />} />

        <Route path="/line-chart" element={<UserProfile />} />
        <Route path="/bar-chart" element={<UserProfile />} />
      </Route>

      <Route path='/signin' element={<Signin />} />
      <Route path='/signup' element={<Signup />} />
    </Routes>
  );
}