import React, { useEffect, useState, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { Card, Button, Badge, Row, Col, Form } from 'react-bootstrap';
import { Trash2, CheckCircle, Clock } from 'lucide-react';

interface Job {
  id: string;
  title: string;
  companyName: string;
  description: string;
  salary: string;
  minCGPA: number;
  eligibleBranches: string[];
  skillsRequired: string[];
  deadline: string;
  applicants: string[];
  isApproved?: boolean;
}

const JobList: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const auth = useContext(AuthContext);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await api.get('/jobs');
      setJobs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setResumeFile(e.target.files[0]);
  };

  const applyForJob = async (jobId: string) => {
    let resumeBase64 = '';
    let resumeName = '';

    if (resumeFile) {
       resumeName = resumeFile.name;
       resumeBase64 = await new Promise((resolve) => {
         const reader = new FileReader();
         reader.readAsDataURL(resumeFile);
         reader.onload = () => resolve(reader.result as string);
       });
    }

    try {
      await api.post('/jobs/apply', { jobId, resume: resumeBase64, resumeName });
      alert('Applied successfully!');
      setResumeFile(null);
      fetchJobs(); 
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to apply');
    }
  };

  const deleteJob = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this job posting?")) return;
    try {
      await api.delete(`/jobs/${id}`);
      setJobs(jobs.filter(job => job.id !== id));
      alert('Job deleted successfully');
    } catch (error) {
      alert('Failed to delete job');
    }
  };

  const approveJob = async (id: string) => {
    try {
      await api.put(`/jobs/approve/${id}`);
      setJobs(jobs.map(job => job.id === id ? { ...job, isApproved: true } : job));
      alert('Job approved successfully');
    } catch (error) {
      alert('Failed to approve job');
    }
  };

  return (
    <div className="mt-4">
      <h3>{auth?.user?.role === 'student' ? 'Recommended Jobs for You' : 'Job Listings'}</h3>
      <Row>
        {jobs.length === 0 ? <p className="text-muted">No jobs found matching your criteria.</p> : jobs.map((job) => (
          <Col md={6} lg={4} key={job.id} className="mb-4">
            <Card className={`h-100 shadow-sm border-0 ${auth?.user?.role !== 'student' && !job.isApproved ? 'border-warning border-2' : ''}`}>
              <Card.Body className="d-flex flex-column">
                <Card.Title className="d-flex justify-content-between align-items-center">
                  {job.title}
                  <Badge bg="primary">{job.salary}</Badge>
                </Card.Title>
                <Card.Subtitle className="mb-2 text-muted d-flex align-items-center gap-2">
                  {job.companyName}
                  {auth?.user?.role !== 'student' && (
                    job.isApproved ? 
                    <Badge bg="success" className="d-flex align-items-center gap-1"><CheckCircle size={10} /> Approved</Badge> : 
                    <Badge bg="warning" text="dark" className="d-flex align-items-center gap-1"><Clock size={10} /> Pending</Badge>
                  )}
                </Card.Subtitle>
                <Card.Text className="small text-muted mb-2">
                  Min CGPA: {job.minCGPA} | Branches: {job.eligibleBranches.join(', ')}
                </Card.Text>
                <Card.Text className="flex-grow-1">
                  {job.description.substring(0, 100)}...
                </Card.Text>
                <div className="mb-3">
                  {job.skillsRequired.map(skill => (
                    <Badge bg="secondary" className="me-1" key={skill}>{skill}</Badge>
                  ))}
                </div>
                
                <div className="mt-auto">
                  {auth?.user?.role === 'student' && (
                    <div className="mt-2">
                       {!job.applicants.includes(auth.user.id) && (
                         <Form.Group className="mb-2">
                           <Form.Label className="small text-muted mb-1">Upload Resume (PDF/Doc)</Form.Label>
                           <Form.Control type="file" size="sm" onChange={handleFileChange} accept=".pdf,.doc,.docx" />
                         </Form.Group>
                       )}
                      <Button 
                        variant={job.applicants.includes(auth.user.id) ? "secondary" : "primary"} 
                        className="w-100"
                        disabled={job.applicants.includes(auth.user.id)}
                        onClick={() => applyForJob(job.id)}
                      >
                        {job.applicants.includes(auth.user.id) ? "Applied" : "Apply Now"}
                      </Button>
                    </div>
                  )}
                  {auth?.user?.role === 'company' && (
                     <p className="text-muted small text-center mb-0">{job.applicants.length} Applicants</p>
                  )}
                  {auth?.user?.role === 'admin' && (
                    <div className="d-flex gap-2 mt-2">
                      {!job.isApproved && (
                        <Button variant="success" size="sm" className="flex-grow-1 d-flex align-items-center justify-content-center gap-2" onClick={() => approveJob(job.id)}>
                          <CheckCircle size={16} /> Approve
                        </Button>
                      )}
                      <Button variant="danger" size="sm" className="flex-grow-1 d-flex align-items-center justify-content-center gap-2" onClick={() => deleteJob(job.id)}>
                        <Trash2 size={16} /> Delete
                      </Button>
                    </div>
                  )}
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default JobList;
