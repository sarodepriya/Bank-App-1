import { useState } from 'react';
import { AccountList } from '../components/AccountList';
import { AccountForm } from '../components/AccountForm';
import { Box, Typography } from '@mui/material';

 const AccountPage = () => {
  const [currentAccount, setCurrentAccount] = useState(null);

  const handleEdit = (account) => {
    setCurrentAccount(account);
  };

  const handleSuccess = () => {
    setCurrentAccount(null);
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Account Management
      </Typography>
      <AccountForm accountToEdit={currentAccount} onSuccess={handleSuccess} />
      <AccountList onEdit={handleEdit} />
    </Box>
  );
};
export default AccountPage;