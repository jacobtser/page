import React, { useState, useEffect } from 'react';
import axios from 'axios';

function PageSender({ user }) {
  const [departments, setDepartments] = useState([]);
  const [staff, setStaff] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedStaff, setSelectedStaff] = useState('');
  const [message, setMessage] = useState('');
  const [priority, setPriority] = useState('normal');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    // Fetch departments
    axios.get('/departments/')
      .then(response => setDepartments(response.data))
      .catch(error => console.error('Error fetching departments:', error));
  }, []);

  useEffect(() => {
    if (selectedDepartment) {
      // Fetch staff for selected department
      axios.get(`/staff/?department=${selectedDepartment}`)
        .then(response => setStaff(response.data))
        .catch(error => console.error('Error fetching staff:', error));
    } else {
      setStaff([]);
    }
  }, [selectedDepartment]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccessMessage('');
    setErrorMessage('');
    
    if (!selectedStaff || !message) {
      setErrorMessage('Please select a recipient and enter a message');
      return;
    }

    axios.post('/pages/', {
      recipient: selectedStaff,
      message,
      priority
    })
    .then(response => {
      setSuccessMessage('Page sent successfully!');
      setMessage('');
      setSelectedDepartment('');
      setSelectedStaff('');
      setPriority('normal');
    })
    .catch(error => {
      console.error('Error sending page:', error);
      setErrorMessage('Failed to send page. Please try again.');
    });
  };

  return (
    <div className="page-sender">
      <h2>Send a Page</h2>
      {successMessage && <div className="success-message">{successMessage}</div>}
      {errorMessage && <div className="error-message">{errorMessage}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="department">Department</label>
          <select
            id="department"
            value={selectedDepartment}
            onChange={(e) => {
              setSelectedDepartment(e.target.value);
              setSelectedStaff('');
            }}
            required
          >
            <option value="">Select a department</option>
            {departments.map(dept => (
              <option key={dept.id} value={dept.id}>{dept.name}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="staff">Recipient</label>
          <select
            id="staff"
            value={selectedStaff}
            onChange={(e) => setSelectedStaff(e.target.value)}
            disabled={!selectedDepartment}
            required
          >
            <option value="">Select a staff member</option>
            {staff.map(staffMember => (
              <option key={staffMember.id} value={staffMember.id}>
                {staffMember.user.first_name} {staffMember.user.last_name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>

        <div className="priority-buttons">
          <button
            type="button"
            className={`priority-button ${priority === 'emergency' ? 'active emergency' : 'emergency'}`}
            onClick={() => setPriority('emergency')}
          >
            Emergency
          </button>
          <button
            type="button"
            className={`priority-button ${priority === 'normal' ? 'active normal' : 'normal'}`}
            onClick={() => setPriority('normal')}
          >
            Normal
          </button>
          <button
            type="button"
            className={`priority-button ${priority === 'low' ? 'active low' : 'low'}`}
            onClick={() => setPriority('low')}
          >
            Low
          </button>
        </div>

        <button type="submit" className="send-button">Send Page</button>
      </form>
    </div>
  );
}

export default PageSender;