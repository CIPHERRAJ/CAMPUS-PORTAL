import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Nav, Card, Button, ListGroup, Badge } from 'react-bootstrap';
import { Users, FileText, BarChart2, CheckCircle, LogOut, LayoutDashboard, XCircle } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell 
} from 'recharts';
import api from '../services/api';
import JobList from '../components/JobList';

interface AdminDashboardProps {
  user: any;
  logout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, logout }) => {
  const [activeTab, setActiveTab] = useState('approvals');
  const [pendingUsers, setPendingUsers] = useState<any[]>([]);
  const [stats, setStats] = useState({ students: 0, companies: 0, activeJobs: 0 });

  useEffect(() => {
    if (activeTab === 'approvals') {
      fetchPendingUsers();
    } else if (activeTab === 'stats') {
      fetchStats();
    }
  }, [activeTab]);

  const fetchPendingUsers = async () => {
    try {
      const res = await api.get('/auth/pending-users');
      setPendingUsers(res.data);
    } catch (error) {
      console.error("Error fetching pending users", error);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await api.get('/auth/stats');
      setStats(res.data);
    } catch (error) {
      console.error("Error fetching stats", error);
    }
  };

  const approveUser = async (id: string) => {
    try {
      await api.put(`/auth/approve/${id}`);
      setPendingUsers(pendingUsers.filter(u => u.id !== id));
      alert('User approved!');
    } catch (error) {
      alert('Approval failed');
    }
  };

  const rejectUser = async (id: string) => {
    if (!window.confirm("Are you sure you want to reject and remove this user?")) return;
    try {
      await api.delete(`/auth/reject/${id}`);
      setPendingUsers(pendingUsers.filter(u => u.id !== id));
      alert('User rejected!');
    } catch (error) {
      alert('Rejection failed');
    }
  };

  // Data for charts
  const barData = [
    { name: 'Active Jobs', value: stats.activeJobs },
    { name: 'Students', value: stats.students },
    { name: 'Companies', value: stats.companies },
  ];

  const pieData = [
    { name: 'Students', value: stats.students },
    { name: 'Companies', value: stats.companies },
  ];

  const COLORS = ['#28a745', '#ffc107', '#007bff', '#dc3545'];

  return (
    <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: '#f4f6f9' }}>
      {/* Sidebar */}
      <div className="bg-dark text-white p-3 d-flex flex-column" style={{ width: '250px', minHeight: '100vh', position: 'fixed' }}>
        <h4 className="mb-4 d-flex align-items-center gap-2 text-warning">
          <LayoutDashboard size={24} /> CRMS Admin
        </h4>
        <Nav className="flex-column flex-grow-1">
          <Nav.Link 
            className={`text-white mb-2 d-flex align-items-center gap-2 ${activeTab === 'approvals' ? 'bg-primary rounded' : ''}`}
            onClick={() => setActiveTab('approvals')}
            style={{ cursor: 'pointer' }}
          >
            <Users size={18} /> Pending Approvals
            {pendingUsers.length > 0 && <Badge bg="danger" className="ms-auto">{pendingUsers.length}</Badge>}
          </Nav.Link>
          <Nav.Link 
            className={`text-white mb-2 d-flex align-items-center gap-2 ${activeTab === 'jobs' ? 'bg-primary rounded' : ''}`}
            onClick={() => setActiveTab('jobs')}
            style={{ cursor: 'pointer' }}
          >
            <FileText size={18} /> Job Postings
          </Nav.Link>
          <Nav.Link 
            className={`text-white mb-2 d-flex align-items-center gap-2 ${activeTab === 'stats' ? 'bg-primary rounded' : ''}`}
            onClick={() => setActiveTab('stats')}
            style={{ cursor: 'pointer' }}
          >
            <BarChart2 size={18} /> Statistics
          </Nav.Link>
        </Nav>
        <div className="mt-auto pt-3 border-top border-secondary">
          <div className="mb-2 px-2 text-white-50 small">Signed in as: {user.name}</div>
          <Button variant="outline-danger" className="w-100 d-flex align-items-center justify-content-center gap-2" onClick={logout}>
            <LogOut size={18} /> Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 p-4" style={{ marginLeft: '250px' }}>
        <Container fluid>
          {activeTab === 'approvals' && (
            <>
              <h2 className="mb-4 text-dark border-bottom pb-2">User Approvals</h2>
              <Row>
                <Col md={12}>
                  <Card className="shadow-sm border-0">
                    <Card.Body>
                      {pendingUsers.length === 0 ? (
                        <div className="text-center py-5 text-muted">
                          <CheckCircle size={48} className="mb-3 text-success" />
                          <h5>All caught up!</h5>
                          <p>No pending user approvals at the moment.</p>
                        </div>
                      ) : (
                        <ListGroup variant="flush">
                          {pendingUsers.map(user => (
                            <ListGroup.Item key={user.id} className="d-flex justify-content-between align-items-center py-3">
                              <div className="d-flex align-items-center gap-3">
                                <div className="bg-light rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                                  <span className="fw-bold text-primary">{user.name.charAt(0).toUpperCase()}</span>
                                </div>
                                <div>
                                  <h6 className="mb-0">{user.name}</h6>
                                  <div className="small text-muted">{user.email} • <Badge bg="info">{user.role}</Badge></div>
                                  {user.role === 'student' && <div className="small text-muted mt-1">CGPA: {user.cgpa} | Dept: {user.branch}</div>}
                                </div>
                              </div>
                              <div className="d-flex gap-2">
                                <Button variant="success" size="sm" className="d-flex align-items-center gap-1" onClick={() => approveUser(user.id)}>
                                  <CheckCircle size={16} /> Approve
                                </Button>
                                <Button variant="danger" size="sm" className="d-flex align-items-center gap-1" onClick={() => rejectUser(user.id)}>
                                  <XCircle size={16} /> Reject
                                </Button>
                              </div>
                            </ListGroup.Item>
                          ))}
                        </ListGroup>
                      )}
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </>
          )}

          {activeTab === 'jobs' && (
            <>
              <h2 className="mb-4 text-dark border-bottom pb-2">Manage Job Postings</h2>
              <JobList />
            </>
          )}

          {activeTab === 'stats' && (
            <>
              <h2 className="mb-4 text-dark border-bottom pb-2">System Statistics</h2>
              <Row className="g-4 mb-4">
                <Col md={4}>
                  <Card className="shadow-sm border-0 text-center p-4 h-100">
                    <h1 className="display-4 text-primary fw-bold">{stats.activeJobs}</h1>
                    <p className="text-muted mb-0">Active Jobs</p>
                  </Card>
                </Col>
                <Col md={4}>
                  <Card className="shadow-sm border-0 text-center p-4 h-100">
                    <h1 className="display-4 text-success fw-bold">{stats.students}</h1>
                    <p className="text-muted mb-0">Registered Students</p>
                  </Card>
                </Col>
                <Col md={4}>
                  <Card className="shadow-sm border-0 text-center p-4 h-100">
                    <h1 className="display-4 text-warning fw-bold">{stats.companies}</h1>
                    <p className="text-muted mb-0">Registered Companies</p>
                  </Card>
                </Col>
              </Row>

              <Row className="g-4">
                <Col md={7}>
                  <Card className="shadow-sm border-0 p-4 h-100">
                    <Card.Title className="mb-4">Resource Overview</Card.Title>
                    <div style={{ width: '100%', height: 300 }}>
                      <ResponsiveContainer>
                        <BarChart data={barData}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip />
                          <Legend />
                          <Bar dataKey="value" fill="#007bff" radius={[4, 4, 0, 0]} name="Count" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </Card>
                </Col>
                <Col md={5}>
                  <Card className="shadow-sm border-0 p-4 h-100">
                    <Card.Title className="mb-4">User Distribution</Card.Title>
                    <div style={{ width: '100%', height: 300 }}>
                      <ResponsiveContainer>
                        <PieChart>
                          <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {pieData.map((_, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </Card>
                </Col>
              </Row>
            </>
          )}
        </Container>
      </div>
    </div>
  );
};

export default AdminDashboard;

