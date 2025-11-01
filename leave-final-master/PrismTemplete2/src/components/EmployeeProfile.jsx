import React from 'react';
import '../styles/EmployeeProfile.css';
import AvatarPhotoDefault from "../assets/Vector.jpg";

const EmployeeProfile = ({
  employee,
  onAvatarClick = null,
  onNameClick = null,
  onEmailClick = null,
  onDesignationClick = null,
  onDivisionClick = null,
  onManagerClick = null,
  className = '',
}) => {
  const {
    initials = 'MK',
    name = 'Manoj Kandan M',
    genId = '255048878',
    email = 'Manoj.kandan@partner.samsung.com',
    designation = 'Outsourcing',
    division = 'Tech Strategy Team\\Smart Infra Group\\Information System & AI Tools',
    manager = 'Ravindra S R (06786669)',
    isOnline = true,
  } = employee || {};

  return (
    <div className={`employee-profile-section ${className}`}>
      <div className="avatar-frame" style={{ width: '48px', height: '48px' }}>
        <div className="avatar-image">
          <img alt={initials} className="avatar-img" src={AvatarPhotoDefault} />
        </div>
        {isOnline && <div className="avatar-online-indicator"></div>}
      </div>
      
      <div className="personal-details">
        <div className="user-info-row">
          <div className="user-name">{name}</div>
          <div className="user-gen-id">Gen ID: {genId}</div>
        </div>
        <div className="user-email">{email}</div>
      </div>
      
      <div className="professional-details">
        <div className="profile-section designation">
          <div className="section-label">Designation</div>
          <div className="section-value">{designation}</div>
        </div>
        <div className="profile-section division">
          <div className="section-label">Division</div>
          <div className="section-value">{division}</div>
        </div>
        <div className="profile-section manager">
          <div className="section-label">Manager</div>
          <div className="section-value">{manager}</div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;
