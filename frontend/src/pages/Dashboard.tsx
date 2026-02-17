import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import AdminDashboard from './AdminDashboard';
import StudentDashboard from './StudentDashboard';
import CompanyDashboard from './CompanyDashboard';
import { Container, Spinner } from 'react-bootstrap';

const Dashboard: React.FC = () => {
  const auth = useContext(AuthContext);

  if (!auth?.user) {
     return (
       <Container className="d-flex justify-content-center align-items-center vh-100">
         <Spinner animation="border" role="status">
           <span className="visually-hidden">Loading...</span>
         </Spinner>
       </Container>
     );
  }

  if (auth.user.role === 'admin') {
    return <AdminDashboard user={auth.user} logout={auth.logout} />;
  }

  if (auth.user.role === 'student') {
    return <StudentDashboard user={auth.user} logout={auth.logout} />;
  }

  if (auth.user.role === 'company') {
    return <CompanyDashboard user={auth.user} logout={auth.logout} />;
  }

  return <div>Unknown Role</div>;
};

export default Dashboard;