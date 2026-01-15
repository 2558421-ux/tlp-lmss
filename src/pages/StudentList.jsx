import React, { useState } from 'react';
import { 
  FaSearch, FaUserPlus, FaFilter, 
  FaEdit, FaTrash, FaEye, FaFileExport 
} from 'react-icons/fa';
import './StudentList.css';
import { db, ref, onValue } from '../firebaseConfig'; // Add this import

const StudentList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    class: '',
    section: '',
    gender: '',
    status: 'active'
  });
  const [students, setStudents] = useState([]); // Change to empty array
  const [loading, setLoading] = useState(true);

  // Fetch real students from Firebase
  useEffect(() => {
    const fetchStudents = () => {
      const usersRef = ref(db, 'users');
      onValue(usersRef, (snapshot) => {
        if (snapshot.exists()) {
          const allUsers = snapshot.val();
          
          // Filter only learners and format data
          const learnersList = Object.entries(allUsers)
            .map(([id, user]) => ({
              id: id,
              admissionNo: `STU${id.substring(0, 8).toUpperCase()}`,
              name: `${user.name || ''} ${user.surname || ''}`.trim() || 'No Name',
              class: user.grade || 'Not Specified',
              section: 'A', // You might want to add section to your user data
              gender: 'Male', // You might want to add gender to your user data
              dob: user.dob || 'N/A', // Add dob field to Admission.jsx
              phone: user.cell || user.parentCell || 'No Phone',
              status: 'active',
              email: user.email || 'No Email',
              school: user.school || 'Not Specified',
              role: user.role || 'learner'
            }))
            .filter(user => user.role === 'learner'); // Only show learners
          
          console.log("Real students from Firebase:", learnersList);
          setStudents(learnersList);
        } else {
          console.log("No users found in Firebase");
          setStudents([]);
        }
        setLoading(false);
      }, {
        onlyOnce: true
      });
    };

    fetchStudents();
  }, []);

  // Filter students based on search and other filters

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         student.admissionNo.includes(searchTerm);
    const matchesFilters = (
      (filters.class === '' || student.class === filters.class) &&
      (filters.section === '' || student.section === filters.section) &&
      (filters.gender === '' || student.gender === filters.gender) &&
      (filters.status === '' || student.status === filters.status)
    );
    return matchesSearch && matchesFilters;
  });

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="student-list-container">
      <div className="page-header">
        <h2>Student Management</h2>
        <div className="header-actions">
          <button className="btn-primary">
            <FaUserPlus /> Add Student
          </button>
          <button className="btn-secondary">
            <FaFileExport /> Export
          </button>
        </div>
      </div>

      <div className="search-filter-container">
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input 
            type="text" 
            placeholder="Search by name or admission number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <button 
          className={`filter-toggle ${showFilters ? 'active' : ''}`}
          onClick={() => setShowFilters(!showFilters)}
        >
          <FaFilter /> Filters
        </button>
      </div>

      {showFilters && (
        <div className="filter-panel">
          <div className="filter-group">
            <label>Class</label>
            <select name="class" value={filters.class} onChange={handleFilterChange}>
              <option value="">All Classes</option>
              <option value="10">Class 10</option>
              <option value="9">Class 9</option>
              {/* Add more classes */}
            </select>
          </div>
          
          <div className="filter-group">
            <label>Section</label>
            <select name="section" value={filters.section} onChange={handleFilterChange}>
              <option value="">All Sections</option>
              <option value="A">Section A</option>
              <option value="B">Section B</option>
              {/* Add more sections */}
            </select>
          </div>
          
          <div className="filter-group">
            <label>Gender</label>
            <select name="gender" value={filters.gender} onChange={handleFilterChange}>
              <option value="">All Genders</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>
          
          <div className="filter-group">
            <label>Status</label>
            <select name="status" value={filters.status} onChange={handleFilterChange}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          
          <button 
            className="btn-clear"
            onClick={() => setFilters({
              class: '',
              section: '',
              gender: '',
              status: 'active'
            })}
          >
            Clear Filters
          </button>
        </div>
      )}

      {loading ? (
  <div className="loading-container">
    <div className="spinner"></div>
    <p>Loading student data from database...</p>
  </div>
) : (
  <div className="student-table-container">
    {/* Your existing table code here */}
  </div>
)}

      <div className="student-table-container">
        <table className="student-table">
          <thead>
            <tr>
              <th>Admission No.</th>
              <th>Student Name</th>
              <th>Class</th>
              <th>Section</th>
              <th>Gender</th>
              <th>DOB</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map(student => (
                <tr key={student.id}>
                  <td>{student.admissionNo}</td>
                  <td>{student.name}</td>
                  <td>{student.class}</td>
                  <td>{student.section}</td>
                  <td>{student.gender}</td>
                  <td>{student.dob}</td>
                  <td>{student.phone}</td>
                  <td>
                    <span className={`status-badge ${student.status}`}>
                      {student.status}
                    </span>
                  </td>
                  <td className="action-buttons">
                    <button className="btn-view">
                      <FaEye />
                    </button>
                    <button className="btn-edit">
                      <FaEdit />
                    </button>
                    <button className="btn-delete">
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="no-results">
                  No students found matching your criteria
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentList;