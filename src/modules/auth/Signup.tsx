import SignUpForm from '../../components/auth/SignUpForm';
import AuthLayout from './AuthLayout';

function Signup() {
  return (
    <>
      <AuthLayout>
        <SignUpForm />
      </AuthLayout>
    </>
  );
}

export default Signup;
