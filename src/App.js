import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from 'antd';
import { connect } from 'react-redux';

import NavBar from './components/navbar/NavBar';
import ProtectedRoute from './components/routes/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/authentication/Login';

const { Header, Content } = Layout;

function App({ user }) {
  const { role } = user;
  console.log(role);

  return (
    <BrowserRouter>
      <div className="App">
        <Layout>
          <Header style={{ height: 'max-content', lineHeight: '0' }}>
            <NavBar />
          </Header>
          <Content style={{ height: '95vh' }}>
            <Routes>
              {/* Routes for guests */}
              <Route
                element={<ProtectedRoute allowedRoles={['guest']} redirectPath="/" />}
              >
                <Route path="/login" element={<Login />} />
              </Route>

              {/* Routes for users and admins */}
              <Route
                element={
                  <ProtectedRoute allowedRoles={['user', 'admin']} />
                }
              >
                <Route path="/" element={<Home />} />
              </Route>

              {/* Catch-all route */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Content>
        </Layout>
      </div>
    </BrowserRouter>
  );
}

const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};

export default connect(mapStateToProps)(App);
