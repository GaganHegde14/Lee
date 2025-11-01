import React from "react";
import "../styles/UserInfo.css";

const UserInfo = ({ name, genId, email, onNameClick, onEmailClick }) => {
  return (
    <div className="user-info">
      <button
        type="button"
        onClick={onNameClick}
        className="user-info-name"
      >
        {name}
      </button>
      <span className="user-info-genid">Gen ID: {genId}</span>
      <button
        type="button"
        onClick={onEmailClick}
        className="user-info-email"
      >
        {email}
      </button>
    </div>
  );
};

export default UserInfo;
