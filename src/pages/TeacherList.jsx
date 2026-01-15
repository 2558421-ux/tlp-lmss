import React, { useState, useEffect } from 'react';
import profile from '../assets/img/profile_three.png';
import './TeacherList.css';
import { db, ref, onValue } from '../firebaseConfig';

const TeacherList = ({navigate}) => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [teachersPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  // Fetch REAL teachers from Firebase
  useEffect(() => {
    const fetchTeachers = () => {
      setLoading(true);
      
      const teachersRef = ref(db, 'users');
      onValue(teachersRef, (snapshot) => {
        if (snapshot.exists()) {
          const allUsers = snapshot.val();
          
          // Filter only teachers from all users
          const teachersList = Object.entries(allUsers)
            .map(([id, user]) => ({
              id: id,
              name: `${user.name || ''} ${user.surname || ''}`.trim() || 'No Name',
              email: user.email || 'No Email',
              phone: user.cell || user.phone || 'No Phone',
              department: user.subject || user.school || 'Not Specified',
              joiningDate: user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A',
              status: 'active',
              role: user.role || 'teacher',
              subject: user.subject || '',
              qualification: user.qualification || ''
            }))
            .filter(user => user.role === 'teacher'); // Only show teachers
          
          console.log("Real teachers from Firebase:", teachersList);
          setTeachers(teachersList);
        } else {
          console.log("No users found in Firebase");
          setTeachers([]);
        }
        setLoading(false);
      }, {
        onlyOnce: true
      });
    };

    fetchTeachers();
  }, []);

  // Filter teachers based on search and department
  const filteredTeachers = teachers.filter(teacher => {
    const matchesSearch = teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         teacher.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (teacher.phone && teacher.phone.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesDepartment = selectedDepartment === 'all' || teacher.department === selectedDepartment;
    return matchesSearch && matchesDepartment;
  });

  // Get current teachers for pagination
  const indexOfLastTeacher = currentPage * teachersPerPage;
  const indexOfFirstTeacher = indexOfLastTeacher - teachersPerPage;
  const currentTeachers = filteredTeachers.slice(indexOfFirstTeacher, indexOfLastTeacher);

  // Change page
  const paginate = pageNumber => setCurrentPage(pageNumber);

  // Departments for filter dropdown (from real data)
  const departments = ['all', ...new Set(teachers.map(teacher => teacher.department).filter(Boolean))];

  return (
    <div className="teacher-list">
      <div className="page-header">
        <div className="page-title">
          <h4>Teacher Management</h4>
          <h6>Manage all teachers in the school</h6>
        </div>
        <div className="page-breadcrumb">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <button onClick={() => navigate('dashboard')} className="breadcrumb-link">
                <li className="breadcrumb-item active" aria-current="page">Teachers</li>
              </button>
            </ol>
          </nav>
        </div>
      </div>

      {/* Stats Row */}
      <div className="stats-row">
        <div className="stat-card">
          <h3>{teachers.length}</h3>
          <p>Total Teachers</p>
        </div>
        <div className="stat-card">
          <h3>{teachers.filter(t => t.status === 'active').length}</h3>
          <p>Active</p>
        </div>
        <div className="stat-card">
          <h3>{departments.length - 1}</h3>
          <p>Departments</p>
        </div>
      </div>

      <div className="card-body">
        <div className="table-controls">
          <div className="row">
            <div className="col-md-3">
              <div className="form-group">
                <label>Department/Subject</label>
                <select 
                  className="form-control" 
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                >
                  {departments.map((dept, index) => (
                    <option key={index} value={dept}>
                      {dept === 'all' ? 'All Departments' : dept}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="col-md-6">
              <div className="form-group">
                <label>Search</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Search by name, email or phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-3 text-right">
              <button 
                onClick={() => navigate('admission')} 
                className="btn btn-primary"
              >
                <i className="fas fa-plus"></i> Add New Teacher
              </button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-5 loading-container">
            <div className="spinner"></div>
            <p>Loading teachers from database...</p>
          </div>
        ) : (
          <>
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Teacher Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Department/Subject</th>
                    <th>Joining Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentTeachers.length > 0 ? (
                    currentTeachers.map((teacher, index) => (
                      <tr key={teacher.id}>
                        <td>{indexOfFirstTeacher + index + 1}</td>
                        <td>
                          <div className="user-info">
                            <img 
                              src={profile} 
                              alt={teacher.name} 
                              className="user-avatar"
                            />
                            <div>
                              <strong>{teacher.name}</strong>
                              {teacher.qualification && (
                                <div className="qualification">
                                  <small>{teacher.qualification}</small>
                                </div>
                              )}
                            </div>
                          </div>
                        </td>
                        <td>{teacher.email}</td>
                        <td>{teacher.phone}</td>
                        <td>{teacher.department}</td>
                        <td>{teacher.joiningDate}</td>
                        <td>
                          <span className={`status-badge ${teacher.status}`}>
                            {teacher.status}
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-info mr-1" title="View">
                            <i className="fas fa-eye"></i>
                          </button>
                          <button className="btn btn-sm btn-primary mr-1" title="Edit">
                            <i className="fas fa-edit"></i>
                          </button>
                          <button className="btn btn-sm btn-danger" title="Delete">
                            <i className="fas fa-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="text-center">
                        {teachers.length === 0 
                          ? 'No teachers registered yet. Add your first teacher!' 
                          : 'No teachers found matching your criteria'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="pagination-container">
              <nav>
                <ul className="pagination">
                  <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                    <button 
                      className="page-link" 
                      onClick={() => paginate(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      Previous
                    </button>
                  </li>
                  
                  {Array.from({ length: Math.ceil(filteredTeachers.length / teachersPerPage) }).map((_, index) => (
                    <li 
                      key={index} 
                      className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}
                    >
                      <button 
                        className="page-link" 
                        onClick={() => paginate(index + 1)}
                      >
                        {index + 1}
                      </button>
                    </li>
                  ))}
                  
                  <li className={`page-item ${currentPage === Math.ceil(filteredTeachers.length / teachersPerPage) ? 'disabled' : ''}`}>
                    <button 
                      className="page-link" 
                      onClick={() => paginate(currentPage + 1)}
                      disabled={currentPage === Math.ceil(filteredTeachers.length / teachersPerPage)}
                    >
                      Next
                    </button>
                  </li>
                </ul>
              </nav>
              <div className="pagination-info">
                Showing {indexOfFirstTeacher + 1} to {Math.min(indexOfLastTeacher, filteredTeachers.length)} of {filteredTeachers.length} entries
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default TeacherList;