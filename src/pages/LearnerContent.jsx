import React, { useState, useEffect } from 'react';
import { db, ref, get } from '../firebaseConfig';
import { 
  CalendarIcon, 
  BookOpenIcon, 
  VideoCameraIcon, 
  AcademicCapIcon,
  ClockIcon,
  DocumentTextIcon,
  ArrowTopRightOnSquareIcon,
  ChevronRightIcon,
  ChartBarIcon,
  LightBulbIcon
} from '@heroicons/react/24/outline';
import './LearnerContent.css';

const LearnerContent = ({ navigate }) => {
  const [contentItems, setContentItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // 'all', 'upcoming', 'revision', 'recording'

  // Content types with icons
  const contentTypes = {
    upcoming: { 
      label: 'Upcoming Classes', 
      icon: CalendarIcon, 
      color: '#d4af37' // Gold
    },
    revision: { 
      label: 'Revision Content', 
      icon: BookOpenIcon, 
      color: '#10b981' // Green
    },
    recording: { 
      label: 'Previous Recordings', 
      icon: VideoCameraIcon, 
      color: '#fbbf24' // Amber/Yellow
    }
  };

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const contentRef = ref(db, 'content');
      const snapshot = await get(contentRef);
      
      if (snapshot.exists()) {
        const contentData = snapshot.val();
        // Convert to array, filter active items
        const allContent = Object.entries(contentData)
          .map(([id, item]) => ({
            id,
            ...item
          }))
          .filter(item => item.active === true)
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        
        setContentItems(allContent);
      } else {
        setContentItems([]);
      }
    } catch (error) {
      console.error('Error fetching content:', error);
      setContentItems([]);
    } finally {
      setLoading(false);
    }
  };

  // Filter content by type
  const filteredContent = filter === 'all' 
    ? contentItems 
    : contentItems.filter(item => item.type === filter);

  // Group content by type for better organization
  const contentByType = {
    upcoming: contentItems.filter(item => item.type === 'upcoming'),
    revision: contentItems.filter(item => item.type === 'revision'),
    recording: contentItems.filter(item => item.type === 'recording')
  };

  if (loading) {
    return (
      <div className="learner-content-loading">
        <div className="loading-spinner"></div>
        <p>Loading content...</p>
      </div>
    );
  }

  return (
    <div className="learner-content">
      {/* Header Section */}
      <div className="content-header">
        <div className="header-left">
          <AcademicCapIcon className="header-icon" />
          <div>
            <h1>Learning Resources</h1>
            <p className="subtitle">Access all your learning materials in one place</p>
          </div>
        </div>
        <div className="header-stats">
          <div className="stat-badge">
            <ChartBarIcon className="stat-badge-icon" />
            <span>{contentItems.length} Total Resources</span>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="content-stats">
        <div className="stat-card upcoming">
          <div className="stat-icon-wrapper">
            <CalendarIcon className="stat-icon" />
          </div>
          <div className="stat-details">
            <h3>{contentByType.upcoming.length}</h3>
            <p>Upcoming Classes</p>
          </div>
          <ChevronRightIcon className="stat-arrow" />
        </div>
        <div className="stat-card revision">
          <div className="stat-icon-wrapper">
            <BookOpenIcon className="stat-icon" />
          </div>
          <div className="stat-details">
            <h3>{contentByType.revision.length}</h3>
            <p>Revision Materials</p>
          </div>
          <ChevronRightIcon className="stat-arrow" />
        </div>
        <div className="stat-card recording">
          <div className="stat-icon-wrapper">
            <VideoCameraIcon className="stat-icon" />
          </div>
          <div className="stat-details">
            <h3>{contentByType.recording.length}</h3>
            <p>Recordings</p>
          </div>
          <ChevronRightIcon className="stat-arrow" />
        </div>
      </div>

      {/* Filter Navigation */}
      <div className="filter-navigation">
        <div className="filter-group">
          <button 
            className={`filter-nav-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Content
            <span className="filter-count">{contentItems.length}</span>
          </button>
          <button 
            className={`filter-nav-btn ${filter === 'upcoming' ? 'active' : ''}`}
            onClick={() => setFilter('upcoming')}
          >
            <CalendarIcon className="filter-icon" />
            Upcoming
            <span className="filter-count">{contentByType.upcoming.length}</span>
          </button>
          <button 
            className={`filter-nav-btn ${filter === 'revision' ? 'active' : ''}`}
            onClick={() => setFilter('revision')}
          >
            <BookOpenIcon className="filter-icon" />
            Revision
            <span className="filter-count">{contentByType.revision.length}</span>
          </button>
          <button 
            className={`filter-nav-btn ${filter === 'recording' ? 'active' : ''}`}
            onClick={() => setFilter('recording')}
          >
            <VideoCameraIcon className="filter-icon" />
            Recordings
            <span className="filter-count">{contentByType.recording.length}</span>
          </button>
        </div>
      </div>

      {/* Content Display */}
      <div className="content-container">
        {filteredContent.length === 0 ? (
          <div className="no-content">
            <p>No content available in this category.</p>
            {filter !== 'all' && (
              <button onClick={() => setFilter('all')} className="btn-view-all">
                View All Content
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Group by type if showing all */}
            {filter === 'all' ? (
              Object.entries(contentByType).map(([type, items]) => 
                items.length > 0 && (
                  <div key={type} className="content-type-section">
                    <h2 className="section-title">
                      {React.createElement(contentTypes[type].icon, { className: 'section-title-icon' })}
                      {contentTypes[type].label}
                    </h2>
                    <div className="content-grid">
                      {items.map(item => (
                        <ContentCard key={item.id} item={item} type={type} />
                      ))}
                    </div>
                  </div>
                )
              )
            ) : (
              // Show filtered content in grid
              <div className="content-grid">
                {filteredContent.map(item => (
                  <ContentCard key={item.id} item={item} type={filter} />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Instructions */}
      <div className="content-instructions">
        <div className="instructions-header">
          <LightBulbIcon className="instructions-icon" />
          <h3>How to Use This Page</h3>
        </div>
        <div className="instructions-grid">
          <div className="instruction-item">
            <div className="instruction-icon-wrapper">
              <CalendarIcon />
            </div>
            <div>
              <h4>Upcoming Classes</h4>
              <p>Click "Join Session" to join live Zoom classes</p>
            </div>
          </div>
          <div className="instruction-item">
            <div className="instruction-icon-wrapper">
              <BookOpenIcon />
            </div>
            <div>
              <h4>Revision Content</h4>
              <p>Study materials and practice exercises</p>
            </div>
          </div>
          <div className="instruction-item">
            <div className="instruction-icon-wrapper">
              <VideoCameraIcon />
            </div>
            <div>
              <h4>Recordings</h4>
              <p>Watch previous class recordings anytime</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Content Card Component
const ContentCard = ({ item, type }) => {
  const typeInfo = {
    upcoming: { 
      label: 'Upcoming Class', 
      action: 'Join Session', 
      icon: CalendarIcon,
      bgColor: 'rgba(212, 175, 55, 0.1)',
      borderColor: '#d4af37'
    },
    revision: { 
      label: 'Revision Material', 
      action: 'Open Content', 
      icon: BookOpenIcon,
      bgColor: 'rgba(16, 185, 129, 0.1)',
      borderColor: '#10b981'
    },
    recording: { 
      label: 'Recording', 
      action: 'Watch Recording', 
      icon: VideoCameraIcon,
      bgColor: 'rgba(251, 191, 36, 0.1)',
      borderColor: '#fbbf24'
    }
  };

  const TypeIcon = typeInfo[type]?.icon || DocumentTextIcon;

  return (
    <div className="content-card" >
      <div className="card-header">
        <div className="card-type">
          <div className="type-icon-wrapper">
            <TypeIcon />
          </div>
          <span>{typeInfo[type]?.label || type}</span>
        </div>
        {item.dateTime && type === 'upcoming' && (
          <div className="card-date">
            <ClockIcon className="date-icon" />
            <span>{new Date(item.dateTime).toLocaleString()}</span>
          </div>
        )}
      </div>
      
      <div className="card-body">
        <h3>{item.title}</h3>
        
        {item.description && (
          <p className="card-description">{item.description}</p>
        )}
        
        <div className="card-meta">
          <div className="meta-item">
            <span className="meta-label">Added:</span>
            <span className="meta-value">{new Date(item.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
      </div>
      
      <div className="card-footer">
        <a 
          href={item.link} 
          target="_blank" 
          rel="noopener noreferrer"
          className="content-link-btn"
        >
          <span>{typeInfo[type]?.action || 'Open'}</span>
          <ArrowTopRightOnSquareIcon className="btn-icon" />
        </a>
      </div>
    </div>
  );
};

export default LearnerContent;