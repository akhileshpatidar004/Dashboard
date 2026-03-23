import PageBreadcrumb from '../../components/commons/PageBreadcrumb';
import DefaultInputs from '../../components/form/form-elements/DefaultInputs';
import SelectInputs from '../../components/form/form-elements/SelectInputs';

export default function FormElements() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Form Elements" />
      <div className='grid grid-col-1 gap-6 xl:grid-cols-2'>
        <div className='space-y-6'>
            <DefaultInputs />
            <SelectInputs />
        </div>
        <div className='space-y-6'>

        </div>
      </div>
    </div>
  );
}
