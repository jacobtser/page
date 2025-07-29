import React, { useState, useEffect } from 'react';
import axios from 'axios';

function StaffList() {
  const [staff, setStaff] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [deptsResponse, staffResponse] = await Promise.all([
          axios.get('/departments/'),
          axios.get('/staff/')
        ]);
        setDepartments(deptsResponse.data);
        setStaff(staffResponse.data);
        setError('');
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Failed to load staff directory. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredStaff = selectedDepartment
    ? staff.filter(member => member.department.id.toString() === selectedDepartment)
    : staff;

  if (loading) return <div>Loading staff directory...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="staff-list">
      <h2>Staff Directory</h2>
      
      <div className="filter-controls">
        <label htmlFor="department-filter">Filter by Department:</label>
        <select
          id="department-filter"
          value={selectedDepartment}
          onChange={(e) => setSelectedDepartment(e.target.value)}
        >
          <option value="">All Departments</option>
          {departments.map(dept => (
            <option key={dept.id} value={dept.id}>{dept.name}</option>
          ))}
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Phone</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredStaff.map(member => (
            <tr key={member.id}>
              <td>{member.user.first_name} {member.user.last_name}</td>
              <td>{member.department.name}</td>
              <td>{member.phone_number}</td>
              <td>
                <span className={`status ${member.is_available ? 'available' : 'unavailable'}`}>
                  {member.is_available ? 'Available' : 'Unavailable'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StaffList;