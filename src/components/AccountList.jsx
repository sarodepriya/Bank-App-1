import { useState, useEffect } from 'react';
import { accountApi } from '../api/accountApi';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton } from '@mui/material';
import { Delete, Edit } from '@mui/icons-material';

export const AccountList = ({ onEdit }) => {
  const [accounts, setAccounts] = useState([]);

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      const data = await accountApi.getAccounts();
      setAccounts(data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await accountApi.deleteAccount(id);
      fetchAccounts();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Account Number</TableCell>
            <TableCell>Customer ID</TableCell>
            <TableCell>Type</TableCell>
            <TableCell>Balance</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {accounts.map((account) => (
            <TableRow key={account.accountNumber}>
              <TableCell>{account.accountNumber}</TableCell>
              <TableCell>{account.customerId}</TableCell>
              <TableCell>{account.type}</TableCell>
              <TableCell>${account.balance.toFixed(2)}</TableCell>
              <TableCell>
                <IconButton onClick={() => onEdit(account)}>
                  <Edit />
                </IconButton>
                <IconButton onClick={() => handleDelete(account.accountNumber)}>
                  <Delete />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};