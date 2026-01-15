import React, { useState } from 'react';
import styles from './LiveClasses.module.css';
import { FaPlay, FaStop, FaCalendarAlt, FaSearch, FaFilter } from 'react-icons/fa';

const LiveClasses = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [streaming, setStreaming] = useState(null);

  const startStream = (id) => {
    setStreaming(id);
    // In a real app, this would launch Google Meet
    console.log(`Starting Google Meet stream for class ${id}`);
  };

  const stopStream = () => {
    setStreaming(null);
  };

  // Dummy data for classes
  const classes = [
    {
      id: 1,
      title: "Mathematics",
      teacher: "John Smith",
      date: "2023-06-15",
      time: "09:00 AM - 10:00 AM",
      students: 25,
      status: "upcoming"
    },
    {
      id: 2,
      title: "Physics",
      teacher: "Sarah Johnson",
      date: "2023-06-15",
      time: "10:30 AM - 11:30 AM",
      students: 20,
      status: "upcoming"
    },
    {
      id: 3,
      title: "Chemistry",
      teacher: "Michael Brown",
      date: "2023-06-15",
      time: "01:00 PM - 02:00 PM",
      students: 18,
      status: "completed"
    },
    {
      id: 4,
      title: "Biology",
      teacher: "Emily Davis",
      date: "2023-06-16",
      time: "09:00 AM - 10:00 AM",
      students: 22,
      status: "upcoming"
    }
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Live Classes Timetable</h2>
        <div className={styles.controls}>
          <div className={styles.search}>
            <FaSearch className={styles.searchIcon} />
            <input type="text" placeholder="Search classes..." />
          </div>
          <button className={styles.filterBtn}>
            <FaFilter /> Filter
          </button>
          <div className={styles.datePicker}>
            <FaCalendarAlt className={styles.calendarIcon} />
            <span>June 15, 2023</span>
          </div>
        </div>
      </div>

      <div className={styles.tabs}>
        <button 
          className={`${styles.tab} ${activeTab === 'all' ? styles.active : ''}`}
          onClick={() => setActiveTab('all')}
        >
          All Classes
        </button>
        <button 
          className={`${styles.tab} ${activeTab === 'upcoming' ? styles.active : ''}`}
          onClick={() => setActiveTab('upcoming')}
        >
          Upcoming
        </button>
        <button 
          className={`${styles.tab} ${activeTab === 'completed' ? styles.active : ''}`}
          onClick={() => setActiveTab('completed')}
        >
          Completed
        </button>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.classTable}>
          <thead>
            <tr>
              <th>Class</th>
              <th>Teacher</th>
              <th>Date</th>
              <th>Time</th>
              <th>Students</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {classes
              .filter(cls => activeTab === 'all' || cls.status === activeTab)
              .map(cls => (
                <tr key={cls.id}>
                  <td>{cls.title}</td>
                  <td>{cls.teacher}</td>
                  <td>{cls.date}</td>
                  <td>{cls.time}</td>
                  <td>{cls.students}</td>
                  <td>
                    <span className={`${styles.status} ${styles[cls.status]}`}>
                      {cls.status}
                    </span>
                  </td>
                  <td>
                    {cls.status === 'upcoming' && (
                      streaming === cls.id ? (
                        <button 
                          className={`${styles.actionBtn} ${styles.stopBtn}`}
                          onClick={stopStream}
                        >
                          <FaStop /> Stop
                        </button>
                      ) : (
                        <button 
                          className={`${styles.actionBtn} ${styles.startBtn}`}
                          onClick={() => startStream(cls.id)}
                        >
                          <FaPlay /> Start
                        </button>
                      )
                    )}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {streaming && (
        <div className={styles.streamingOverlay}>
          <div className={styles.streamingBox}>
            <h3>Google Meet Streaming - {classes.find(c => c.id === streaming).title}</h3>
            <div className={styles.videoPlaceholder}>
              <p>Google Meet would be embedded here</p>
            </div>
            <button 
              className={`${styles.actionBtn} ${styles.stopBtn}`}
              onClick={stopStream}
            >
              <FaStop /> End Meeting
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LiveClasses;