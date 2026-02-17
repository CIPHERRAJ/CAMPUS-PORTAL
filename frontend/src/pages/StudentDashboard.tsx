import React, { useState } from 'react';
import { Container, Row, Col, Nav, Card, Button } from 'react-bootstrap';
import { User, Briefcase, FileText, LogOut, LayoutDashboard, GraduationCap } from 'lucide-react';
import JobList from '../components/JobList';

interface StudentDashboardProps {
  user: any;
  logout: () => void;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ user, logout }) => {
  const [activeTab, setActiveTab] = useState('jobs');

  return (
    <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {/* Sidebar */}
      <div className="text-white p-3 d-flex flex-column" style={{ width: '250px', minHeight: '100vh', position: 'fixed', backgroundColor: '#1a237e' }}>
        <h4 className="mb-4 d-flex align-items-center gap-2 py-2 border-bottom border-white-50">
          <GraduationCap size={28} className="text-warning" /> 
          <span className="fw-bold" style={{ letterSpacing: '0.5px' }}>CRMS Portal</span>
        </h4>
        <div className="mb-4 px-2">
            <small className="text-white-50 text-uppercase fw-bold" style={{ fontSize: '0.7rem', letterSpacing: '1.2px' }}>Student Panel</small>
        </div>
        <Nav className="flex-column flex-grow-1">
          <Nav.Link 
            className={`text-white mb-2 d-flex align-items-center gap-2 p-3 rounded transition-all ${activeTab === 'jobs' ? 'shadow fw-bold' : ''}`}
            onClick={() => setActiveTab('jobs')}
            onMouseEnter={(e) => { if(activeTab !== 'jobs') e.currentTarget.style.backgroundColor = '#0d1245'; }}
            onMouseLeave={(e) => { if(activeTab !== 'jobs') e.currentTarget.style.backgroundColor = 'transparent'; }}
            style={{ 
              cursor: 'pointer', 
              transition: '0.3s', 
              backgroundColor: activeTab === 'jobs' ? '#000000' : 'transparent',
              color: 'white'
            }}
          >
            <Briefcase size={20} /> Job Feed
          </Nav.Link>
          <Nav.Link 
            className={`text-white mb-2 d-flex align-items-center gap-2 p-3 rounded transition-all ${activeTab === 'profile' ? 'shadow fw-bold' : ''}`}
            onClick={() => setActiveTab('profile')}
            onMouseEnter={(e) => { if(activeTab !== 'profile') e.currentTarget.style.backgroundColor = '#0d1245'; }}
            onMouseLeave={(e) => { if(activeTab !== 'profile') e.currentTarget.style.backgroundColor = 'transparent'; }}
            style={{ 
              cursor: 'pointer', 
              transition: '0.3s', 
              backgroundColor: activeTab === 'profile' ? '#000000' : 'transparent',
              color: 'white'
            }}
          >
            <User size={20} /> My Profile
          </Nav.Link>
          <Nav.Link 
            className={`text-white mb-2 d-flex align-items-center gap-2 p-3 rounded transition-all ${activeTab === 'applications' ? 'shadow fw-bold' : ''}`}
            onClick={() => setActiveTab('applications')}
            onMouseEnter={(e) => { if(activeTab !== 'applications') e.currentTarget.style.backgroundColor = '#0d1245'; }}
            onMouseLeave={(e) => { if(activeTab !== 'applications') e.currentTarget.style.backgroundColor = 'transparent'; }}
            style={{ 
              cursor: 'pointer', 
              transition: '0.3s', 
              backgroundColor: activeTab === 'applications' ? '#000000' : 'transparent',
              color: 'white'
            }}
          >
            <FileText size={20} /> Applications
          </Nav.Link>
        </Nav>
        <div className="mt-auto pt-3 border-top border-white-50">
          <div className="mb-3 px-2 small text-white-50">
            Logged in as:<br/>
            <strong className="text-white">{user.name}</strong>
          </div>
          <Button variant="outline-light" className="w-100 d-flex align-items-center justify-content-center gap-2 border-white-50" onClick={logout}>
            <LogOut size={18} /> Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 p-4" style={{ marginLeft: '250px' }}>
        <Container fluid>
          {activeTab === 'jobs' && (
            <>
              <h2 className="mb-4 text-dark fw-bold border-bottom pb-2">Available Opportunities</h2>
              <JobList />
            </>
          )}

          {activeTab === 'profile' && (
            <>
              <h2 className="mb-4 text-dark fw-bold border-bottom pb-2">My Profile</h2>
              <Row>
                <Col md={10} lg={8}>
                  <Card className="shadow border-0 mb-4 overflow-hidden">
                    <div style={{ height: '100px', backgroundColor: '#3f51b5' }}></div>
                    <Card.Body className="px-4 pb-4" style={{ marginTop: '-40px' }}>
                      <div className="d-flex align-items-end gap-3 mb-4">
                        <div className="bg-white rounded-circle p-1 shadow">
                          <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center shadow-inner" style={{ width: '80px', height: '80px', fontSize: '2.5rem', fontWeight: 'bold' }}>
                            {user.name.charAt(0).toUpperCase()}
                          </div>
                        </div>
                        <div className="pb-1">
                          <h3 className="mb-0 fw-bold text-dark">{user.name}</h3>
                          <p className="text-secondary mb-0 fw-medium">{user.email}</p>
                        </div>
                      </div>
                      
                      <div className="pt-3">
                        <h5 className="mb-4 text-primary fw-bold d-flex align-items-center gap-2">
                           <LayoutDashboard size={20} /> Academic Overview
                        </h5>
                        <Row className="g-4">
                          <Col md={6}>
                            <div className="p-4 rounded-4 border-0 shadow-sm" style={{ backgroundColor: '#f0f4f8' }}>
                              <label className="d-block text-secondary small text-uppercase fw-bold mb-2" style={{ letterSpacing: '0.5px' }}>Department</label>
                              <span className="fw-bold fs-4 text-dark">{user.branch}</span>
                            </div>
                          </Col>
                          <Col md={6}>
                            <div className="p-4 rounded-4 border-0 shadow-sm" style={{ backgroundColor: '#fff9c4' }}>
                              <label className="d-block text-secondary small text-uppercase fw-bold mb-2" style={{ letterSpacing: '0.5px' }}>Current CGPA</label>
                              <span className="fw-bold fs-4 text-dark">{user.cgpa}</span>
                            </div>
                          </Col>
                        </Row>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </>
          )}

          {activeTab === 'applications' && (
            <>
               <h2 className="mb-4 text-dark border-bottom pb-2">My Applications</h2>
               <Card className="shadow-sm border-0 p-5 text-center">
                 <div className="text-muted">
                   <FileText size={48} className="mb-3 opacity-25" />
                   <h5>No applications yet</h5>
                   <p>Start applying to jobs from the Job Feed!</p>
                   <Button variant="primary" onClick={() => setActiveTab('jobs')}>Browse Jobs</Button>
                 </div>
               </Card>
            </>
          )}
        </Container>
      </div>
    </div>
  );
};

export default StudentDashboard;
