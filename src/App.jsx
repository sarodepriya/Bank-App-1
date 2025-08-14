import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AppBar, Toolbar, Button, Container } from '@mui/material';
import CustomerPage from '../src/pages/CustomerPage';
import AccountPage from '../src/pages/AccountPage';

const App = () => {
  return (
    <Router>
      <AppBar position="static">
        <Toolbar>
          <Button color="inherit" component={Link} to="/customers">
            Customers
          </Button>
          <Button color="inherit" component={Link} to="/accounts">
            Accounts
          </Button>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Routes>
          <Route path="/customers" element={<CustomerPage />} />
          <Route path="/accounts" element={<AccountPage />} />
          <Route path="/" element={<CustomerPage />} />
        </Routes>
      </Container>
    </Router>
  );
};
export default App;