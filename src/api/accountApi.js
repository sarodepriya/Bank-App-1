import axios from 'axios';

const API_URL = 'http://localhost:5000/accounts';

const getAccounts = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error('Error fetching accounts:', error);
    throw error;
  }
};

const createAccount = async (accountData) => {
  try {
    const response = await axios.post(API_URL, accountData);
    return response.data;
  } catch (error) {
    console.error('Error creating account:', error);
    throw error;
  }
};

const updateAccount = async (id, accountData) => {
  try {
    const response = await axios.put(`${API_URL}/${id}`, accountData);
    return response.data;
  } catch (error) {
    console.error('Error updating account:', error);
    throw error;
  }
};

const deleteAccount = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting account:', error);
    throw error;
  }
};

export const accountApi = {
  getAccounts,
  createAccount,
  updateAccount,
  deleteAccount
};