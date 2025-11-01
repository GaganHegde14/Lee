import React from "react";
import "../styles/ActionButtons.css";
import ApprovalSvg from "../assets/approval.svg";

const ActionButtons = ({ onReject, onApprove }) => {
  return (
    <div className="action-buttons-container">
      <button 
        className="action-button reject-button"
        onClick={onReject}
      >
        Reject
      </button>
      <img 
        src={ApprovalSvg}
        alt="Approval"
        className="approval-button-img"
        onClick={onApprove}
      />
    </div>
  );
};

export default ActionButtons;
