import { useState, useEffect } from 'react';
import { accountApi } from '../api/accountApi';
import { TextField, Button, Box, Typography, MenuItem } from '@mui/material';

export const AccountForm = ({ accountToEdit, onSuccess }) => {
  const [account, setAccount] = useState({
    customerId: '',
    type: 'checking',
    balance: 0
  });

  useEffect(() => {
    if (accountToEdit) {
      setAccount(accountToEdit);
    }
  }, [accountToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAccount(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (account.accountNumber) {
        await accountApi.updateAccount(account.accountNumber, account);
      } else {
        await accountApi.createAccount(account);
      }
      onSuccess();
      setAccount({ customerId: '', type: 'checking', balance: 0 });
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
      <Typography variant="h6">
        {account.accountNumber ? 'Edit Account' : 'Add New Account'}
      </Typography>
      <TextField
        margin="normal"
        required
        fullWidth
        label="Customer ID"
        name="customerId"
        value={account.customerId}
        onChange={handleChange}
      />
      <TextField
        margin="normal"
        required
        fullWidth
        select
        label="Account Type"
        name="type"
        value={account.type}
        onChange={handleChange}
      >
        <MenuItem value="checking">Checking</MenuItem>
        <MenuItem value="savings">Savings</MenuItem>
        <MenuItem value="credit">Credit</MenuItem>
      </TextField>
      <TextField
        margin="normal"
        required
        fullWidth
        label="Initial Balance"
        name="balance"
        type="number"
        value={account.balance}
        onChange={handleChange}
      />
      <Button type="submit" variant="contained" sx={{ mt: 2 }}>
        {account.accountNumber ? 'Update' : 'Create'}
      </Button>
    </Box>
  );
};