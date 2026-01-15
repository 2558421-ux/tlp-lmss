import React, { useState } from 'react';
import { 
  FaUsers, FaChalkboardTeacher, 
  FaBook, FaClipboardList, FaMoneyBillWave,
  FaBookOpen, FaCog, FaVideo,
  FaHome, FaPeopleArrows, FaInfoCircle, FaMapMarkerAlt,
  FaStore, FaSchool, FaPager, FaGraduationCap,
  FaUserShield, FaChild, FaChartLine,
  FaTools, FaVrCardboard, FaBuilding, 
} from 'react-icons/fa';
import { FaUniversity } from 'react-icons/fa'
import { BsFileEarmarkBarGraph } from 'react-icons/bs';
import './Sidebar.css';

const Sidebar = ({ collapsed, mobileOpen, navigate, currentPage, userRole = 'learner' }) => {
  const [expandedItems, setExpandedItems] = useState([]);

  const _toggleSubmenu = (itemId) => {
    if (expandedItems.includes(itemId)) {
      setExpandedItems(expandedItems.filter(id => id !== itemId));
    } else {
      setExpandedItems([...expandedItems, itemId]);
    }
  };
  
  // Common menu items for all roles
  const commonItems = [
    { id: 'home', icon: <FaHome />, label: 'Home' },
    { id: 'dashboard', icon: <BsFileEarmarkBarGraph />, label: 'Dashboard' },
    { id: 'profile', icon: <FaUsers />, label: 'My Profile' },
    { id: 'books', icon: <FaBook />, label: 'Books' },
    { id: 'communication', icon: <FaPeopleArrows />, label: 'Communication' },
    { id: 'events', icon: <FaVideo />, label: 'Events' },
    { id: 'store', icon: <FaStore />, label: 'Store' },
    { id: 'policy', icon: <FaClipboardList />, label: 'Privacy Policy' },
    { id: 'terms', icon: <FaClipboardList />, label: 'Terms of Service' }
  ];

  // Admin-specific menu items
  const adminItems = [
    { id: 'admission', icon: <FaUsers />, label: 'User Registration' },
    { id: 'teachers_list', icon: <FaChalkboardTeacher />, label: 'Teachers Management' },
    { id: 'student_list', icon: <FaGraduationCap />, label: 'Students Management' },
    { id: 'admin_colleges', label: 'Colleges Management', icon: <FaUniversity /> }, // Add this line
    { id: 'admin_centres', label: 'Centres Management', icon: <FaBuilding /> }, // Add this line
    { id: 'admin_courses', label: 'Courses Management', icon: <FaBook /> }, // Add this line
    { id: 'admin_classes', label: 'Manage Classes', icon: 'fa-chalkboard' }, // NEW
    { id: 'admin_content', label: 'Content Management', icon: 'fa-file-alt' }, // Add Content Management
    { id: 'admin_subjects', label: 'Subjects Management', icon: <FaClipboardList /> }, // Add this line

    { id: 'classes', icon: <FaChalkboardTeacher />, label: 'Classes Management' },
    { id: 'subjects', icon: <FaBookOpen />, label: 'Subjects Management' },
    { id: 'admin/gmeet/timetable', icon: <FaVideo />, label: 'Live Classes Schedule' },
    { id: 'matric', icon: <FaPager />, label: 'Matric Verification' },
    { id: 'tvet', icon: <FaSchool />, label: 'TVET Colleges' },
    { id: 'settings', icon: <FaCog />, label: 'System Settings' }
  ];

  // Teacher-specific menu items
  const teacherItems = [
    { id: 'classes', icon: <FaChalkboardTeacher />, label: 'My Classes' },
    { id: 'subjects', icon: <FaBookOpen />, label: 'My Subjects' },
    { id: 'student_list', icon: <FaGraduationCap />, label: 'My Students' },
    { id: 'teachers_courses', icon: <FaChalkboardTeacher />, label: 'Teacher Courses' },
    { id: 'admin/gmeet/timetable', icon: <FaVideo />, label: 'My Live Classes' },
    { id: 'community_training', icon: <FaChalkboardTeacher />, label: 'Community Training' }
  ];

  // Learner-specific menu items
  const learnerItems = [
    { id: 'classes', icon: <FaChalkboardTeacher />, label: 'My Classes' },
    { id: 'learner_content', icon: <FaBook />, label: 'Learning Content' }, // Add this
    { id: 'subjects', icon: <FaBookOpen />, label: 'My Subjects' },
    { id: 'tools', icon: <FaTools />, label: 'Learning Tools' },
    { id: 'vr', icon: <FaVrCardboard />, label: 'VR/AR Lab' },
    { id: 'info_centre', icon: <FaInfoCircle />, label: 'Learning Resources' },
    { id: 'school_locator', icon: <FaMapMarkerAlt />, label: 'Find Schools' }
  ];

  // Parent-specific menu items
  const parentItems = [
    { id: 'child_progress', icon: <FaChartLine />, label: 'Child Progress' },
    { id: 'child_classes', icon: <FaChalkboardTeacher />, label: "Child's Classes" },
    { id: 'communication', icon: <FaPeopleArrows />, label: 'Teacher Communication' },
    { id: 'school_locator', icon: <FaMapMarkerAlt />, label: 'School Locator' }
  ];

  // Function to get menu items based on role
  const getMenuItems = () => {
    let items = [...commonItems];
    
    switch(userRole) {
      case 'admin':
        items = [...items, ...adminItems];
        break;
      case 'teacher':
        items = [...items, ...teacherItems];
        break;
      case 'learner':
        items = [...items, ...learnerItems];
        break;
      case 'parent':
        items = [...items, ...parentItems];
        break;
      default:
        // Default to learner items if role is not specified
        items = [...items, ...learnerItems];
    }
    
    return items;
  };

  const menuItems = getMenuItems();

  const isActive = (itemId) => {
    return currentPage.startsWith(itemId);
  };

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
      <div className="sidebar-content">
        {/* Role Badge - Shows current user role */}
        {!collapsed && (
          <div className="role-badge-section">
            <div className={`role-badge role-${userRole}`}>
              <span className="role-icon">
                {userRole === 'admin' && <FaUserShield />}
                {userRole === 'teacher' && <FaChalkboardTeacher />}
                {userRole === 'learner' && <FaGraduationCap />}
                {userRole === 'parent' && <FaChild />}
              </span>
              <span className="role-text">
                {userRole ? userRole.charAt(0).toUpperCase() + userRole.slice(1) : 'Guest'}
              </span>
            </div>
          </div>
        )}

        <ul className="sidebar-menu">
          {menuItems.map(item => (
            <React.Fragment key={item.id}>
              <li
                className={`sidebar-item ${isActive(item.id) ? 'active' : ''}`}
                onClick={() => navigate(item.id)}
              >
                <span className="sidebar-icon">{item.icon}</span>
                {!collapsed && <span className="sidebar-label">{item.label}</span>}
              </li>
              
              {/* Render sub-items if not collapsed */}
              {item.subItems && !collapsed && (
                <ul className="submenu">
                  {item.subItems.map(subItem => (
                    <li
                      key={subItem.id}
                      className={`submenu-item ${currentPage === subItem.id ? 'active' : ''}`}
                      onClick={() => navigate(subItem.id)}
                    >
                      {subItem.label}
                    </li>
                  ))}
                </ul>
              )}
            </React.Fragment>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;