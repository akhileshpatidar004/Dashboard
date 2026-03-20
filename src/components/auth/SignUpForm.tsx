import { useState } from 'react';
import { FaChevronLeft } from 'react-icons/fa';
import { Link } from 'react-router';
import Label from '../form/Label';
import { IoEye } from 'react-icons/io5';
import Checkbox from '../form/input/Checkbox';
import Button from '../ui/button/Button';
import Input from '../form/input/inputField';
import { IoMdEyeOff } from 'react-icons/io';

function SignUpForm() {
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
              Sign Up
            </h1>
            <p className="text-sm text-gray-500">
              Enter your email and password to sign up!
            </p>
          </div>
          <div>
            <form>
              <div className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-1">
                    <Label>
                      First Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      type="text"
                      id="fname"
                      name="fname"
                      placeholder="Enter your first name"
                    />
                  </div>
                  <div className="sm:col-span-1">
                    <Label>
                      Last Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      type="text"
                      id="lname"
                      name="lname"
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>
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
                      {showPassword ? (
                        <IoEye className="fill-gray-500" />
                      ) : (
                        <IoMdEyeOff className="fill-gray-500" />
                      )}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Checkbox
                    className="w-5 h-5"
                    checked={checked}
                    onChange={setChecked}
                  />
                  <p className="inline-block font-normal text-gray-500 text-sm">
                    By creating an account means you agree to the
                    <span className="text-gray-800">Terms and conditions,</span>
                    and our
                    <span className="text-gray-800">Privacy policy</span>
                  </p>
                </div>

                <div>
                  <Button className="w-full" size="sm">
                    Sign Up
                  </Button>
                </div>
              </div>
            </form>

            <div className="mt-5">
              <p className="text-sm font-normal text-center text-gray-700 sm:text-start">
                Already have an account?
                <Link
                  to="/signin"
                  className="text-brand-500 hover:text-brand-600"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUpForm;
