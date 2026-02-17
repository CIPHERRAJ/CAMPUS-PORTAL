import React, { useState, useEffect } from 'react';
import { Container, Nav, Card, Button, Form, Table } from 'react-bootstrap';
import { PlusCircle, List, LogOut, Building2, Users, FileText } from 'lucide-react';
import JobPost from '../components/JobPost';
import JobList from '../components/JobList';
import api from '../services/api';

interface CompanyDashboardProps {
  user: any;
  logout: () => void;
}

const CompanyDashboard: React.FC<CompanyDashboardProps> = ({ user, logout }) => {
  const [activeTab, setActiveTab] = useState('post-job');
  const [myJobs, setMyJobs] = useState<any[]>([]);
  const [applicants, setApplicants] = useState<any[]>([]);
  const [selectedJobId, setSelectedJobId] = useState<string>('');

  useEffect(() => {
    if (activeTab === 'applicants') {
      fetchMyJobs();
    }
  }, [activeTab]);

  const fetchMyJobs = async () => {
    try {
      const res = await api.get('/jobs');
      setMyJobs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchApplicants = async (jobId: string) => {
    setSelectedJobId(jobId);
    if (!jobId) {
      setApplicants([]);
      return;
    }
    try {
      const res = await api.get(`/jobs/${jobId}/applicants`);
      setApplicants(res.data);
    } catch (err) {
      console.error(err);
      setApplicants([]);
    }
  };

  return (
    <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: '#f4f6f9' }}>
      {/* Sidebar */}
      <div className="bg-dark text-white p-3 d-flex flex-column" style={{ width: '250px', minHeight: '100vh', position: 'fixed' }}>
        <h4 className="mb-4 d-flex align-items-center gap-2 text-info">
          <Building2 size={24} /> CRMS Portal
        </h4>
        <div className="mb-4 px-2">
            <small className="text-white-50 text-uppercase" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>Company Panel</small>
        </div>
        <Nav className="flex-column flex-grow-1">
          <Nav.Link 
            className={`text-white mb-2 d-flex align-items-center gap-2 ${activeTab === 'post-job' ? 'bg-info text-dark rounded shadow-sm fw-bold' : ''}`}
            onClick={() => setActiveTab('post-job')}
            style={{ cursor: 'pointer' }}
          >
            <PlusCircle size={18} /> Post New Job
          </Nav.Link>
          <Nav.Link 
            className={`text-white mb-2 d-flex align-items-center gap-2 ${activeTab === 'my-jobs' ? 'bg-info text-dark rounded shadow-sm fw-bold' : ''}`}
            onClick={() => setActiveTab('my-jobs')}
            style={{ cursor: 'pointer' }}
          >
            <List size={18} /> My Listings
          </Nav.Link>
          <Nav.Link 
            className={`text-white mb-2 d-flex align-items-center gap-2 ${activeTab === 'applicants' ? 'bg-info text-dark rounded shadow-sm fw-bold' : ''}`}
            onClick={() => setActiveTab('applicants')}
            style={{ cursor: 'pointer' }}
          >
            <Users size={18} /> View Applicants
          </Nav.Link>
        </Nav>
        <div className="mt-auto pt-3 border-top border-secondary">
          <div className="mb-2 px-2 text-white small">Signed in as: <strong>{user.name}</strong></div>
          <Button variant="outline-danger" className="w-100 d-flex align-items-center justify-content-center gap-2" onClick={logout}>
            <LogOut size={18} /> Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 p-4" style={{ marginLeft: '250px' }}>
        <Container fluid>
          {activeTab === 'post-job' && (
            <>
              <h2 className="mb-4 text-dark border-bottom pb-2">Create New Job Posting</h2>
              <JobPost />
            </>
          )}

          {activeTab === 'my-jobs' && (
            <>
              <h2 className="mb-4 text-dark border-bottom pb-2">My Active Listings</h2>
              <JobList />
            </>
          )}

          {activeTab === 'applicants' && (
            <>
               <h2 className="mb-4 text-dark border-bottom pb-2">Recent Applicants</h2>
               <Card className="shadow-sm border-0 p-4">
                 <Form.Group className="mb-4">
                   <Form.Label>Select a Job Posting to View Applicants</Form.Label>
                   <Form.Select 
                     value={selectedJobId} 
                     onChange={(e) => fetchApplicants(e.target.value)}
                   >
                     <option value="">-- Select a Job --</option>
                     {myJobs.map(job => (
                       <option key={job.id} value={job.id}>
                         {job.title} ({job.applicants.length} Applicants)
                       </option>
                     ))}
                   </Form.Select>
                 </Form.Group>

                 {selectedJobId && applicants.length === 0 && (
                   <div className="text-center py-5 text-muted">
                     <Users size={48} className="mb-3 opacity-25" />
                     <h5>No applicants yet</h5>
                     <p>Students who apply will appear here.</p>
                   </div>
                 )}

                 {applicants.length > 0 && (
                   <Table striped hover responsive>
                     <thead>
                       <tr>
                         <th>Name</th>
                         <th>Email</th>
                         <th>CGPA</th>
                         <th>Branch</th>
                         <th>Resume</th>
                       </tr>
                     </thead>
                     <tbody>
                       {applicants.map(app => (
                         <tr key={app.id}>
                           <td>{app.name}</td>
                           <td>{app.email}</td>
                           <td>{app.cgpa}</td>
                           <td>{app.branch}</td>
                           <td>
                             {app.resume ? (
                               <a href={`http://localhost:5000${app.resume}`} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-primary d-flex align-items-center gap-1" style={{ width: 'fit-content' }}>
                                 <FileText size={14} /> View
                               </a>
                             ) : <span className="text-muted small">N/A</span>}
                           </td>
                         </tr>
                       ))}
                     </tbody>
                   </Table>
                 )}
               </Card>
            </>
          )}
        </Container>
      </div>
    </div>
  );
};

export default CompanyDashboard;
