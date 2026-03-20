import SignInForm from '../../components/auth/SignInForm';
import AuthLayout from './AuthLayout';

function Signin() {
  return (
    <>
      <AuthLayout>
        <SignInForm />
      </AuthLayout>
    </>
  );
}

export default Signin;
