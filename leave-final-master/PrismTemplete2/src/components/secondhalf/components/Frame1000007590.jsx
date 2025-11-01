import React from "react";
import "../styles/Frame1000007590.css";

const Frame1000007590 = ({ 
  leaveType = "Paternity Leave",
  appliedDate = "30-June-2025",
  leaveFrom = "02-May-2025",
  leaveTo = "15-Aug-2025",
  refDate = "10-Aug-2025",
  noOfDays = "182"
}) => {
  return (
    <div className="leave-list-container">
      <div className="leave-list-header">
        <p className="leave-list-title">Leave List</p>
      </div>
      
      <div className="leave-list-content">
        <div className="leave-list-table-header">
          <div className="leave-list-header-bg"></div>
          <div className="leave-list-headers">
            <p className="leave-list-header-cell leave-type-header">Leave Type</p>
            <p className="leave-list-header-cell applied-date-header">Applied Date</p>
            <p className="leave-list-header-cell leave-from-header">Leave From</p>
            <p className="leave-list-header-cell leave-to-header">Leave To</p>
            <p className="leave-list-header-cell ref-date-header">Ref. Date</p>
            <p className="leave-list-header-cell no-of-days-header">No of Days</p>
          </div>
        </div>
        
        <div className="leave-list-row">
          <p className="leave-list-cell leave-type-cell">{leaveType}</p>
          <p className="leave-list-cell applied-date-cell">{appliedDate}</p>
          <p className="leave-list-cell leave-from-cell">{leaveFrom}</p>
          <p className="leave-list-cell leave-to-cell">{leaveTo}</p>
          <p className="leave-list-cell ref-date-cell">{refDate}</p>
          <p className="leave-list-cell no-of-days-cell">{noOfDays}</p>
        </div>
      </div>
    </div>
  );
};

export default Frame1000007590;
