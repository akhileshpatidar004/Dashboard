import { useState } from 'react';
import Label from '../../components/form/Label';
import Input from '../../components/form/input/inputField';

export default function UserInfoCard() {
  const [swapToEdit, setSwapToEdit] = useState(false);

  return (
    <>
      {swapToEdit ? (
        <>
          <div className="border border-gray-200 rounded-2xl relative w-full bg-white p-5 lg:p-11">
            <div className="px-2 flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h4 className="mb-2 text-lg font-semibold text-center text-gray-800 xl:text-left">
                  {' '}
                  Edit Personal Information{' '}
                </h4>
                <p className="text-sm text-gray-500 text-center">
                  Update your details to keep profile up-to-date
                </p>
              </div>
              <form>
                <div className="px-2 pb-3">
                  <div className="mt-7">
                    <h5 className="mb-5 text-lg font-medium text-gray-800 lg:mb-6">
                      Personal Information
                    </h5>

                    <div className="grid grid-col-1 gap-x-6 gap-y-6 lg:grid-cols-2">
                      <div className="col-span-2 lg:col-span-2">
                        <Label>First Name</Label>
                        <Input type="text" value="Akhilesh" />
                      </div>

                      <div className="col-span-2 lg:col-span-2">
                        <Label>Last Name</Label>
                        <Input type="text" value="Patidar" />
                      </div>

                      <div className="col-span-2 lg:col-span-2">
                        <Label>Email Address</Label>
                        <Input type="text" value="ab@g.com" />
                      </div>

                      <div className="col-span-2 lg:col-span-2">
                        <Label>Phone</Label>
                        <Input type="text" value="+910000000000" />
                      </div>

                      <div className="col-span-2">
                        <Label>Bio</Label>
                        <Input type="text" value="Team Manager" />
                      </div>
                    </div>
                  </div>
                </div>
              </form>
              <button
                onClick={() => {
                  setSwapToEdit(false);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 lg:inline-flex lg:w-auto"
              >
                <svg
                  className="fill-current"
                  width="18"
                  height="18"
                  viewBox="0 0 14 14"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M3.40717 4.46881C3.11428 4.17591 3.11428 3.70104 3.40717 3.40815C3.70006 3.11525 4.17494 3.11525 4.46783 3.40815L6.99943 5.93975L9.53095 3.40822C9.82385 3.11533 10.2987 3.11533 10.5916 3.40822C10.8845 3.70112 10.8845 4.17599 10.5916 4.46888L8.06009 7.00041L10.5916 9.53193C10.8845 9.82482 10.8845 10.2997 10.5916 10.5926C10.2987 10.8855 9.82385 10.8855 9.53095 10.5926L6.99943 8.06107L4.46783 10.5927C4.17494 10.8856 3.70006 10.8856 3.40717 10.5927C3.11428 10.2998 3.11428 9.8249 3.40717 9.53201L5.93877 7.00041L3.40717 4.46881Z"
                  />
                </svg>
                Close
              </button>

              <button
                onClick={() => {
                  setSwapToEdit(false);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 lg:inline-flex lg:w-auto"
              >
                Save
              </button>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="p-5 border border-gray-200 rounded-2xl lg:p-6">
            <div className='flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between'>
              <div className='w-full lg:w-2xl'>
                <h4 className="text-lg font-semibold text-gray-800 lg:mb-6 ">
                  Personal Information
                </h4>

                <div className='grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-7 2xl:gap-x-32' >
                    <div>
                        <p className='mb-2 text-xs leading-normal text-gray-500 '>First Name</p>
                        <p className='text-sm font-medium text-gray-800 '>Akhilesh</p>
                    </div>
                    <div>
                        <p className='mb-2 text-xs leading-normal text-gray-500 '>Last Name</p>
                        <p className='text-sm font-medium text-gray-800 '>Patidar</p>
                    </div>
                    <div>
                        <p className='mb-2 text-xs leading-normal text-gray-500 '>Email Address</p>
                        <p className='text-sm font-medium text-gray-800 '>abcdefghi@gmail.com</p>
                    </div>
                    <div>
                        <p className='mb-2 text-xs leading-normal text-gray-500 '>Phone</p>
                        <p className='text-sm font-medium text-gray-800 '>+910000000000</p>
                    </div>
                    <div>
                        <p className='mb-2 text-xs leading-normal text-gray-500 '>Bio</p>
                        <p className='text-sm font-medium text-gray-800 '>Team Leader</p>
                    </div>
                </div>
              </div>
            <button
              onClick={() => {
                setSwapToEdit(true);
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 lg:inline-flex lg:w-auto"
            >
              <svg
                className="fill-current"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M15.0911 2.78206C14.2125 1.90338 12.7878 1.90338 11.9092 2.78206L4.57524 10.116C4.26682 10.4244 4.0547 10.8158 3.96468 11.2426L3.31231 14.3352C3.25997 14.5833 3.33653 14.841 3.51583 15.0203C3.69512 15.1996 3.95286 15.2761 4.20096 15.2238L7.29355 14.5714C7.72031 14.4814 8.11172 14.2693 8.42013 13.9609L15.7541 6.62695C16.6327 5.74827 16.6327 4.32365 15.7541 3.44497L15.0911 2.78206ZM12.9698 3.84272C13.2627 3.54982 13.7376 3.54982 14.0305 3.84272L14.6934 4.50563C14.9863 4.79852 14.9863 5.2734 14.6934 5.56629L14.044 6.21573L12.3204 4.49215L12.9698 3.84272ZM11.2597 5.55281L5.6359 11.1766C5.53309 11.2794 5.46238 11.4099 5.43238 11.5522L5.01758 13.5185L6.98394 13.1037C7.1262 13.0737 7.25666 13.003 7.35947 12.9002L12.9833 7.27639L11.2597 5.55281Z"
                  fill=""
                />
              </svg>
              Edit
            </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
