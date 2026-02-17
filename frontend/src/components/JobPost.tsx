import React, { useState } from 'react';
import api from '../services/api';
import { Form, Button, Alert, Card } from 'react-bootstrap';

const JobPost: React.FC = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    skillsRequired: '',
    minCGPA: '',
    eligibleBranches: '',
    salary: '',
    deadline: '',
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/jobs/create', formData);
      setMessage({ type: 'success', text: 'Job posted successfully!' });
      setFormData({
        title: '', description: '', skillsRequired: '', minCGPA: '', eligibleBranches: '', salary: '', deadline: ''
      });
    } catch (err: any) {
      setMessage({ type: 'danger', text: 'Failed to post job' });
    }
  };

  return (
    <Card className="p-4 shadow-sm mb-4">
      <h3>Post a New Job</h3>
      {message.text && <Alert variant={message.type}>{message.text}</Alert>}
      <Form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-6 mb-3">
            <Form.Label>Job Title</Form.Label>
            <Form.Control name="title" value={formData.title} onChange={handleChange} required />
          </div>
          <div className="col-md-6 mb-3">
            <Form.Label>Salary (CTC)</Form.Label>
            <Form.Control name="salary" value={formData.salary} onChange={handleChange} required />
          </div>
        </div>
        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control as="textarea" rows={3} name="description" value={formData.description} onChange={handleChange} required />
        </Form.Group>
        <div className="row">
          <div className="col-md-6 mb-3">
            <Form.Label>Required Skills (comma separated)</Form.Label>
            <Form.Control name="skillsRequired" value={formData.skillsRequired} onChange={handleChange} placeholder="Java, React, SQL" required />
          </div>
          <div className="col-md-6 mb-3">
            <Form.Label>Eligible Branches (comma separated)</Form.Label>
            <Form.Control name="eligibleBranches" value={formData.eligibleBranches} onChange={handleChange} placeholder="CSE, ECE, ME" required />
          </div>
        </div>
        <div className="row">
          <div className="col-md-6 mb-3">
            <Form.Label>Min CGPA</Form.Label>
            <Form.Control type="number" step="0.1" name="minCGPA" value={formData.minCGPA} onChange={handleChange} required />
          </div>
          <div className="col-md-6 mb-3">
            <Form.Label>Deadline</Form.Label>
            <Form.Control type="date" name="deadline" value={formData.deadline} onChange={handleChange} required />
          </div>
        </div>
        <Button type="submit" variant="success">Post Job</Button>
      </Form>
    </Card>
  );
};

export default JobPost;
