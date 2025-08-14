import { useState, useEffect } from 'react';
import { customerApi } from '../api/customerApi';
import { TextField, Button, Box, Typography } from '@mui/material';

export const CustomerForm = ({ customerToEdit, onSuccess }) => {
  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    phone: ''
  });

  useEffect(() => {
    if (customerToEdit) {
      setCustomer(customerToEdit);
    }
  }, [customerToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (customer.id) {
        await customerApi.updateCustomer(customer.id, customer);
      } else {
        await customerApi.createCustomer(customer);
      }
      onSuccess();
      setCustomer({ name: '', email: '', phone: '' });
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
      <Typography variant="h6">
        {customer.id ? 'Edit Customer' : 'Add New Customer'}
      </Typography>
      <TextField
        margin="normal"
        required
        fullWidth
        label="Name"
        name="name"
        value={customer.name}
        onChange={handleChange}
      />
      <TextField
        margin="normal"
        required
        fullWidth
        label="Email"
        name="email"
        type="email"
        value={customer.email}
        onChange={handleChange}
      />
      <TextField
        margin="normal"
        fullWidth
        label="Phone"
        name="phone"
        value={customer.phone}
        onChange={handleChange}
      />
      <Button type="submit" variant="contained" sx={{ mt: 2 }}>
        {customer.id ? 'Update' : 'Create'}
      </Button>
    </Box>
  );
};