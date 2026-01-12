import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import ProductsList from './pages/ProductsList';
import ProductDetail from './pages/ProductDetail';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Switch>
          <Route path="/login" component={Login} />
          <ProtectedRoute path="/products" component={ProductsList} />
          <ProtectedRoute path="/product/:id" component={ProductDetail} />
          <Route path="/" exact component={ProductsList} />
        </Switch>
      </Layout>
    </Router>
  );
};

export default App;