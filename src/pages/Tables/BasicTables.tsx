import ComponentCard from '../../components/commons/ComponentCard';
import PageBreadcrumb from '../../components/commons/PageBreadcrumb';
import BasicTableOne from '../../components/tables/BasicTableOne';

function BasicTables() {
  return (
    <>
      <PageBreadcrumb pageTitle="Basic Tables" />
      <ComponentCard title="Basic Table 1">
        <BasicTableOne />
      </ComponentCard>
    </>
  );
}

export default BasicTables;
