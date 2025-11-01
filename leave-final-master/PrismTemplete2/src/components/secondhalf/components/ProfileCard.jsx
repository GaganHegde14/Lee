import React from "react";
import "../styles/ProfileCard.css";

const ProfileCard = ({ designation, division, manager, onDesignationClick, onDivisionClick, onManagerClick }) => {
  return (
    <div className="profile-card">
      <div className="profile-card-row">
        <span className="profile-card-label">Designation</span>
        <button
          type="button"
          onClick={onDesignationClick}
          className="profile-card-button"
        >
          {designation}
        </button>
      </div>

      <div className="profile-card-row">
        <span className="profile-card-label">Division</span>
        <button
          type="button"
          onClick={onDivisionClick}
          className="profile-card-button"
        >
          {division}
        </button>
      </div>

      <div className="profile-card-row">
        <span className="profile-card-label">Manager</span>
        <button
          type="button"
          onClick={onManagerClick}
          className="profile-card-button"
        >
          {manager}
        </button>
      </div>
    </div>
  );
};

export default ProfileCard;
