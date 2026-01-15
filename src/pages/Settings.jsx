import React from 'react';
import './Settings.css';
import johnOrr from '../assets/img/john_orr.jpg';
import Footer from '../components/Footer';

const Settings = () => {
  return (
    <div className="general-settings">
      <h3 className="settings-title">General Settings</h3>
      
      <div className="settings-section">
        <h4 className="section-title">Basic Information</h4>
        <div className="settings-form">
          <div className="form-row">
            <div className="form-group">
              <label>School Name</label>
              <input 
                type="text" 
                placeholder="Enter school name"
                defaultValue="Smart School Academy"
              />
            </div>
            <div className="form-group">
              <label>School Code</label>
              <input 
                type="text" 
                placeholder="Enter school code"
                defaultValue="SCH12345"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Phone Number</label>
              <input 
                type="tel" 
                placeholder="Enter phone number"
                defaultValue="+1 234 567 8900"
              />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input 
                type="email" 
                placeholder="Enter email address"
                defaultValue="info@smartschool.edu"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <h4 className="section-title">School Identity</h4>
        <div className="settings-form">
          <div className="form-row">
            <div className="form-group logo-upload">
              <label>School Logo</label>
              <div className="logo-preview">
                <img src={johnOrr} alt="School Logo" />
                <div className="upload-controls">
                  <input type="file" id="logo-upload" accept="image/*" />
                  <label htmlFor="logo-upload" className="upload-btn">
                    Change Logo
                  </label>
                  <button className="remove-btn">Remove</button>
                </div>
              </div>
            </div>
            <div className="form-group favicon-upload">
              <label>Favicon</label>
              <div className="favicon-preview">
                <img src="/favicon-placeholder.png" alt="Favicon" />
                <div className="upload-controls">
                  <input type="file" id="favicon-upload" accept="image/*" />
                  <label htmlFor="favicon-upload" className="upload-btn">
                    Change Favicon
                  </label>
                  <button className="remove-btn">Remove</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <h4 className="section-title">Address Information</h4>
        <div className="settings-form">
          <div className="form-group">
            <label>Address Line 1</label>
            <input 
              type="text" 
              placeholder="Enter address line 1"
              defaultValue="123 Education Street"
            />
          </div>
          <div className="form-group">
            <label>Address Line 2</label>
            <input 
              type="text" 
              placeholder="Enter address line 2"
              defaultValue="Knowledge District"
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>City</label>
              <input 
                type="text" 
                placeholder="Enter city"
                defaultValue="Techville"
              />
            </div>
            <div className="form-group">
              <label>State/Region</label>
              <input 
                type="text" 
                placeholder="Enter state/region"
                defaultValue="Digital State"
              />
            </div>
            <div className="form-group">
              <label>Zip/Postal Code</label>
              <input 
                type="text" 
                placeholder="Enter zip code"
                defaultValue="12345"
              />
            </div>
          </div>
          <div className="form-group">
            <label>Country</label>
            <select defaultValue="United States">
              <option>United States</option>
              <option>United Kingdom</option>
              <option>Canada</option>
              <option>Australia</option>
              <option>India</option>
            </select>
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button className="save-btn">Save Changes</button>
        <button className="cancel-btn">Cancel</button>
      </div>
      <Footer />
    </div>
  );
};

export default Settings;