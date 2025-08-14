import { useState } from 'react';
import { CustomerList } from '../components/CustomerList';
import { CustomerForm } from '../components/CustomerForm';
import { Box, Typography } from '@mui/material';

const CustomerPage = () => {
  const [currentCustomer, setCurrentCustomer] = useState(null);

  const handleEdit = (customer) => {
    setCurrentCustomer(customer);
  };

  const handleSuccess = () => {
    setCurrentCustomer(null);
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Customer Management
      </Typography>
      <CustomerForm customerToEdit={currentCustomer} onSuccess={handleSuccess} />
      <CustomerList onEdit={handleEdit} />
    </Box>
  );
};
export default CustomerPage;