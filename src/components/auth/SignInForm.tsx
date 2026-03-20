import { useState } from 'react';
import { FaChevronLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Label from '../form/Label';
import Input from '../form/input/inputField';
import { IoEye } from 'react-icons/io5';
import { IoMdEyeOff } from 'react-icons/io';
import Checkbox from '../form/input/Checkbox';
import Button from '../ui/button/Button';

function SignInForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [checked, setChecked] = useState(false);
  return (
    <div className="flex flex-col flex-1">
      <div className="w-full max-w-md pt-10 mx-auto">
        <Link
          to={'/'}
          className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 font-semibold"
        >
          <FaChevronLeft size={18} className="mr-1" />
          Back to dashboard
        </Link>
      </div>

      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
        <div>
          <div className="mb-5 sm:mb-8">
            <h1 className="mb-2 font-semibold text-gray-800 text-4xl">
              Sign In
            </h1>
            <p className="text-sm text-gray-500">
              Enter your email and password to sign in
            </p>
          </div>
          <div>
            <form>
              <div className="space-y-6">
                <div>
                  <Label>
                    Email <span className="text-red-500">*</span>
                  </Label>
                  <Input placeholder="abc@gmail.com" />
                </div>

                <div>
                  <Label>
                    Password <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                    />
                    <span
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute z-30 cursor-pointer right-4 top-1/2 -translate-y-1/2"
                    >
                      {showPassword ? <IoEye className='fill-gray-500' /> : <IoMdEyeOff className='fill-gray-500' />}
                    </span>
                  </div>
                </div>

                <div className='flex items-center justify-between'>
                  <div className='flex items-center gap-3'>
                      <Checkbox checked={checked} onChange={setChecked} />
                      <span className='block font-normal text-gray-700 text-sm'> Keep me logged in </span>
                  </div>
                  <Link to="/" className='text-sm text-brand-500 hover:text-brand-600'>
                    Forget password ?
                  </Link> 
                </div>
                <div>
                  <Button className="w-full" size="sm">Sign In</Button>
                </div>
              </div>
            </form>

            <div className='mt-5'>
              <p className='text-sm font-normal text-center text-gray-700 sm:text-start'>
                Don&apos;t have an account?
                <Link to="/signup" className='text-brand-500 hover:text-brand-600'>Sign up</Link>
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default SignInForm;
