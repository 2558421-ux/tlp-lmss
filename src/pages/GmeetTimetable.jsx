import React, { useState, useEffect } from 'react';
import './GmeetTimetable.css';
import Footer from '../components/Footer';

const GmeetTimetable = ({ navigate, id, mode = 'timetable' }) => {
  const items = [
    { id: 1, title: 'Meeting Alpha', host: 'John Doe', date: '2025-04-10', time: '10:00 AM', status: 'Scheduled' },
    { id: 2, title: 'Team Sync', host: 'Jane Smith', date: '2025-04-11', time: '02:00 PM', status: 'Scheduled' },
    { id: 3, title: 'Project Update', host: 'Alice Brown', date: '2025-04-12', time: '09:30 AM', status: 'Scheduled' },
    { id: 4, title: 'Design Review', host: 'Tom White', date: '2025-04-13', time: '11:00 AM', status: 'Scheduled' },
    { id: 5, title: 'Client Call', host: 'Emily Clark', date: '2025-04-14', time: '03:00 PM', status: 'Scheduled' },
    { id: 6, title: 'Budget Planning', host: 'Chris Green', date: '2025-04-15', time: '01:00 PM', status: 'Scheduled' },
    { id: 7, title: 'Product Launch', host: 'David Blue', date: '2025-04-16', time: '12:00 PM', status: 'Scheduled' },
    { id: 8, title: 'Team Meetup', host: 'Laura Red', date: '2025-04-17', time: '04:30 PM', status: 'Scheduled' },
    { id: 9, title: 'Kickoff Meeting', host: 'Michael Yellow', date: '2025-04-18', time: '10:15 AM', status: 'Scheduled' },
    { id: 10, title: 'Feedback Session', host: 'Sarah Violet', date: '2025-04-19', time: '02:45 PM', status: 'Scheduled' },
  ];

  const handleJoinClick = (id) => {
    alert(`Joining ${id}`);
  };

  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [currentMeeting, setCurrentMeeting] = useState(null);

  // Sample data -> replace with your API calls
  useEffect(() => {
    const sampleMeetings = [
      {
        id: 1,
        title: 'Mathematics Class',
        class: 'Grade 10-A',
        subject: 'Mathematics',
        teacher: 'John Smith',
        date: '2023-06-15',
        time: '09:00 - 10:00',
        meetingUrl: 'https://meet.google.com/abc-xyz-123',
        status: 'upcoming'
      },
      {
        id: 2,
        title: 'Science Lab',
        class: 'Grade 9-B',
        subject: 'Science',
        teacher: 'Sarah Johnson',
        date: '2023-06-15',
        time: '11:00 - 12:30',
        meetingUrl: 'https://meet.google.com/def-uvw-456',
        status: 'completed'
      },
      {
        id: 3,
        title: 'History Lecture',
        class: 'Grade 11-C',
        subject: 'History',
        teacher: 'Michael Brown',
        date: '2023-06-16',
        time: '14:00 - 15:00',
        meetingUrl: 'https://meet.google.com/ghi-rst-789',
        status: 'upcoming'
      },
      {
        id: 4,
        title: 'Project Update',
        class: 'Grade 12-A',
        subject: 'History',
        teacher: 'Michael Brown',
        date: '2023-06-16',
        time: '14:00 - 15:00',
        meetingUrl: 'https://meet.google.com/ghi-rst-789',
        status: 'completed'
      },
      {
        id: 5,
        title: 'Design Review',
        class: 'Grade 1-C',
        subject: 'History',
        teacher: 'Michael Brown',
        date: '2023-06-16',
        time: '14:00 - 15:00',
        meetingUrl: 'https://meet.google.com/ghi-rst-789',
        status: 'cancelled'
      },
      {
        id: 6,
        title: 'Client Call',
        class: 'Grade 4-C',
        subject: 'History',
        teacher: 'Michael Brown',
        date: '2023-06-16',
        time: '14:00 - 15:00',
        meetingUrl: 'https://meet.google.com/ghi-rst-789',
        status: 'upcoming'
      },
      {
        id: 7,
        title: 'Budget Planning',
        class: 'Grade 8-B',
        subject: 'History',
        teacher: 'Michael Brown',
        date: '2023-06-16',
        time: '14:00 - 15:00',
        meetingUrl: 'https://meet.google.com/ghi-rst-789',
        status: 'completed'
      },
      {
        id: 8,
        title: 'Product Launch',
        class: 'Grade 5-C',
        subject: 'History',
        teacher: 'Michael Brown',
        date: '2023-06-16',
        time: '14:00 - 15:00',
        meetingUrl: 'https://meet.google.com/ghi-rst-789',
        status: 'upcoming'
      },
      {
        id: 9,
        title: 'Team Meetup',
        class: 'Grade 12-B',
        subject: 'History',
        teacher: 'Michael Brown',
        date: '2023-06-16',
        time: '14:00 - 15:00',
        meetingUrl: 'https://meet.google.com/ghi-rst-789',
        status: 'completed'
      }
      
    ];
    
    setMeetings(sampleMeetings);
    setLoading(false);

    // Handle edit mode if ID is provided
    if (id && mode === 'edit') {
      const meetingToEdit = sampleMeetings.find(m => m.id === parseInt(id));
      setCurrentMeeting(meetingToEdit);
      setIsCreating(false);
    } else if (mode === 'create') {
      setIsCreating(true);
      setCurrentMeeting({
        title: '',
        class: '',
        subject: '',
        teacher: '',
        date: '',
        time: '',
        meetingUrl: '',
        status: 'upcoming'
      });
    }
  }, [id, mode]);

  const filteredMeetings = meetings.filter(meeting => {
    if (filter === 'all') return true;
    return meeting.status === filter;
  }).filter(meeting => {
    if (!dateFilter) return true;
    return meeting.date === dateFilter;
  });

  const handleJoinMeeting = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCreateNew = () => {
    navigate('admin/gmeet/create');
  };

  const handleEditMeeting = (id) => {
    navigate('admin/gmeet/edit', { id });
  };

  const handleBackToList = () => {
    navigate('admin/gmeet/timetable');
  };

  const handleSaveMeeting = () => {
    // Add your save logic here
    alert('Meeting saved!');
    handleBackToList();
  };

  // Render form for create/edit mode
  if (isCreating || mode === 'edit') {
    return (
      <div className="gmeet-timetable">
        <div className="page-header">
          <div className="page-title">
            <h4>{mode === 'edit' ? 'Edit Meeting' : 'Create New Meeting'}</h4>
          </div>
          <button onClick={handleBackToList} className="btn btn-secondary">
            Back to List
          </button>
        </div>

        <div className="card">
          <div className="card-body">
            <div className="form-group">
              <label>Meeting Title</label>
              <input 
                type="text" 
                className="form-control" 
                value={currentMeeting?.title || ''}
                onChange={(e) => setCurrentMeeting({...currentMeeting, title: e.target.value})}
              />
            </div>
            
            {/* Add other form fields similarly */}
            
            <div className="form-group">
              <label>Meeting URL</label>
              <input 
                type="text" 
                className="form-control" 
                value={currentMeeting?.meetingUrl || ''}
                onChange={(e) => setCurrentMeeting({...currentMeeting, meetingUrl: e.target.value})}
              />
            </div>
            
            <button onClick={handleSaveMeeting} className="btn btn-primary">
              Save Meeting
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Render timetable view
  return (
    <div className="gmeet-timetable">
      <div className="page-header">
        <div className="page-title">
          <h4>Google Meet Timetable</h4>
          <h6>Manage Google Meet Classes</h6>
        </div>
        
      </div>

        <div className="card-body">
          <div className="table-controls">
            <div className="row">
              <div className="col-md-3">
                <div className="form-group">
                  <label>Filter by Status</label>
                  <select 
                    className="form-control" 
                    value={filter} 
                    onChange={(e) => setFilter(e.target.value)}
                  >
                    <option value="all">All Meetings</option>
                    <option value="upcoming">Upcoming</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
              <div className="col-md-3">
                <div className="form-group">
                  <label>Filter by Date</label>
                  <input 
                    type="date" 
                    className="form-control" 
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-md-6 text-right">
                <button onClick={handleCreateNew} className="btn btn-primary">
                  <i className="fas fa-plus"></i> Add New Meeting
                </button>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="sr-only">Loading...</span>
              </div>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Meeting Title</th>
                    <th>Class</th>
                    <th>Subject</th>
                    <th>Teacher</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMeetings.length > 0 ? (
                    filteredMeetings.map((meeting, index) => (
                      <tr key={meeting.id}>
                        <td>{index + 1}</td>
                        <td>{meeting.title}</td>
                        <td>{meeting.class}</td>
                        <td>{meeting.subject}</td>
                        <td>{meeting.teacher}</td>
                        <td>{meeting.date}</td>
                        <td>{meeting.time}</td>
                        <td>
                          <span className={`badge badge-${meeting.status === 'upcoming' ? 'success' : 'secondary'}`}>
                            {meeting.status}
                          </span>
                        </td>
                        <td>
                          {meeting.status === 'upcoming' && (
                            <button 
                              className="btn btn-sm btn-primary"
                              onClick={() => handleJoinMeeting(meeting.meetingUrl)}
                            >
                              <i className="fas fa-video"></i> Join
                            </button>
                          )}
                          <button 
                            onClick={() => handleEditMeeting(meeting.id)}
                            className="btn btn-sm btn-info ml-1"
                          >
                            <i className="fas fa-edit"></i>
                          </button>
                          <button className="btn btn-sm btn-danger ml-1">
                            <i className="fas fa-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="9" className="text-center">No meetings found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      <div className="table-container">
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Host</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.title}</td>
              <td>{item.host}</td>
              <td>{item.date}</td>
              <td>{item.time}</td>
              <td>{item.status}</td>
              <td>
                <button
                  className="join-button"
                  onClick={() => handleJoinClick(item.id)}
                >
                  Join
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <Footer />
    </div>
  );
};

export default GmeetTimetable;
