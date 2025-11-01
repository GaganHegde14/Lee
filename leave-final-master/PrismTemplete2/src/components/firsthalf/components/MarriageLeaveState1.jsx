import React, { useState } from "react";
// Renamed CSS import
import "../styles/MarriageLeaveState1.css";
import Header from "./Header";
import EmployeeProfile from "./EmployeeProfile";
import RequiredInfo from "./CancelLeaveHeader"; 
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import applyIcon from "../assets/svg/applyicon.svg";
import noteIcon from "../assets/svg/Note.svg";
import dateIcon from "../assets/svg/date_icon.svg";
import plusIcon from "../assets/svg/plus-icon .svg";
import viewPoliceIcon from "../assets/svg/viewpolice.svg";

// Renamed component
const MarriageLeaveState1 = () => {
  // Event handlers... (keep all handlers)
  const handleBackClick = () => {};
  const handleClockClick = () => {};
  const handleAvatarClick = () => {};
  const handleNameClick = () => {};
  const handleEmailClick = () => {};
  const handleRequiredInfoClick = () => {};
  const handleDesignationClick = () => {};
  const handleDivisionClick = () => {};
  const handleLocationClick = () => {};
  const handleManagerClick = () => {};
  const handleRejectClick = () => {};
  const handleApprovalClick = () => {};
  const handleViewPoliciesClick = () => {};

  const employeeData = {
    initials: "MK",
    name: "Manoj Kandan M",
    genId: "255048778",
    email: "Manoj.kandan@partner.samsung.com",
    designation: "Outsourcing",
    division:
      "Tech Strategy Team\\Smart Infra Group\\Information System & AI Tools",
    location: "Bangalore",
    manager: "Ravindra S R (06786669)",
    isOnline: true,
  };

  const [requestType, setRequestType] = useState("apply");
  const [dayType, setDayType] = useState("full");
  const [leaveType, setLeaveType] = useState("Marriage Leave"); // Default to Marriage Leave
  const [isNoteOpen, setIsNoteOpen] = useState(false);
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [isAcknowledged, setIsAcknowledged] = useState(false);

  const toggleNote = () => setIsNoteOpen((p) => !p);

  const handleAddToLeaveList = () => {
    console.log("Add to Leave list clicked", {
        requestType,
        dayType,
        leaveType,
        fromDate,
        toDate,
     });
  };


  return (
    <div className="apply-leave-container-MarriageLeave">
      <Header
          breadcrumb="My Workspace >  Leave Approval Request"
          title={
            <span>
              Leave Request or Cancel{" "}
              <span className="employee-submit-text-MarriageLeave">
                - Employee Submit
              </span>
            </span>
          }
          onBackClick={handleBackClick}
          onClockClick={handleClockClick}
        />

        <EmployeeProfile
          employee={employeeData}
          onAvatarClick={handleAvatarClick}
          onNameClick={handleNameClick}
          onEmailClick={handleEmailClick}
          onDesignationClick={handleDesignationClick}
          onDivisionClick={handleDivisionClick}
          onLocationClick={handleLocationClick}
          onManagerClick={handleManagerClick}
        />

        <RequiredInfo onClick={handleRequiredInfoClick} />

      <div className="apply-leave-section-MarriageLeave">
        <div className="apply-leave-content-MarriageLeave">
          <div className="apply-approval-section-MarriageLeave">
            <div className="section-header-MarriageLeave">
               <div className="section-header-left-MarriageLeave">
                 <img src={applyIcon} alt="Apply" className="apply-icon-MarriageLeave"/>
                 <span className="section-title-MarriageLeave">Apply/Approval Leave</span>
               </div>
               <div className="header-right-controls-MarriageLeave">
                 {/* Specific balance text for Marriage Leave can be added here if needed */}
                 <div className="note-wrapper-MarriageLeave">
                   <button className="note-fab-MarriageLeave " onClick={toggleNote} type="button" aria-label="Toggle note">
                     <img src={noteIcon} alt="Note" className="note-icon-MarriageLeave"/>
                   </button>
                   {isNoteOpen && (
                     <div className="note-panel-MarriageLeave" role="dialog" aria-label="Note">
                       <button type="button" className="note-close-MarriageLeave" aria-label="Close note" onClick={() => setIsNoteOpen(false)}>×</button>
                       <div className="note-panel-header-MarriageLeave">Note:</div>
                       <ul className="note-list-MarriageLeave">
                         <li>When user selects a Suggest <strong>Auto leave type</strong>, the system generates and suggests auto leave types so the user can use those leaves, and they can edit or delete the leave type.</li>
                         {/* Add specific notes for Marriage Leave if available */}
                       </ul>
                     </div>
                   )}
                 </div>
               </div>
            </div>
            <div className="apply-cancel-container-MarriageLeave">
              {/* Row 1: Request Type and Day Type */}
              <div className="row-MarriageLeave request-and-day-MarriageLeave">
                <div className="request-type-section-MarriageLeave">
                  <label className="request-type-label-MarriageLeave">Request Type</label>
                  <div className="request-type-options-MarriageLeave">
                    <label className="radio-option-MarriageLeave">
                      <input type="radio" name="requestType" value="apply" checked={requestType === "apply"} onChange={() => setRequestType("apply")}/>
                      <span className="radio-text-MarriageLeave">Apply Leave</span>
                    </label>
                    <label className="radio-option-MarriageLeave">
                      <input type="radio" name="requestType" value="cancel" checked={requestType === "cancel"} onChange={() => setRequestType("cancel")}/>
                      <span className="radio-text-MarriageLeave">Cancel Leave</span>
                    </label>
                  </div>
                </div>
                <div className="day-type-section-MarriageLeave">
                  <label className="request-type-label-MarriageLeave">Day Type</label>
                  <div className="request-type-options-MarriageLeave">
                     <label className="radio-option-MarriageLeave">
                       <input type="radio" name="dayType" value="full" checked={dayType === "full"} onChange={() => setDayType("full")}/>
                       <span className="radio-text-MarriageLeave">Full day</span>
                     </label>
                     <label className="radio-option-MarriageLeave">
                       <input type="radio" name="dayType" value="first" checked={dayType === "first"} onChange={() => setDayType("first")}/>
                       <span className="radio-text-MarriageLeave">First Half</span>
                     </label>
                     <label className="radio-option-MarriageLeave">
                       <input type="radio" name="dayType" value="second" checked={dayType === "second"} onChange={() => setDayType("second")}/>
                       <span className="radio-text-MarriageLeave">Second Half</span>
                     </label>
                  </div>
                </div>
              </div>

              {/* Row 2: Leave Type, From Date, To Date */}
              <div className="row-MarriageLeave controls-row-MarriageLeave three-col-layout-MarriageLeave">
                <div className="control-MarriageLeave">
                  <label className="control-label-MarriageLeave">Leave Type</label>
                  <select
                    className="control-select-MarriageLeave"
                    value={leaveType}
                    onChange={(e) => setLeaveType(e.target.value)}
                  >
                    <option>Marriage Leave</option>
                    <option>Auto Suggest</option>
                    <option>CL</option>
                    <option>SL</option>
                    <option>PL</option>
                    {/* Add other relevant types */}
                  </select>
                </div>

                <div className="control-MarriageLeave">
                  <label className="control-label-MarriageLeave">From Date</label>
                  <div className="date-input-MarriageLeave">
                    <DatePicker
                      selected={fromDate}
                      onChange={(date) => setFromDate(date)}
                      dateFormat="dd-MMM-yyyy" // Example format, adjust if needed
                      placeholderText="dd-mmm-yyyy"
                      className="date-native-MarriageLeave"
                    />
                    <div className="date-button-MarriageLeave">
                      <img src={dateIcon} alt="calendar" className="date-icon-MarriageLeave"/>
                    </div>
                  </div>
                </div>

                <div className="control-MarriageLeave">
                  <label className="control-label-MarriageLeave">To Date</label>
                  <div className="date-input-MarriageLeave">
                    <DatePicker
                      selected={toDate}
                      onChange={(date) => setToDate(date)}
                      dateFormat="dd-MMM-yyyy" // Example format, adjust if needed
                      placeholderText="dd-mmm-yyyy"
                      className="date-native-MarriageLeave"
                      minDate={fromDate}
                    />
                    <div className="date-button-MarriageLeave">
                      <img src={dateIcon} alt="calendar" className="date-icon-MarriageLeave"/>
                    </div>
                  </div>
                </div>
              </div>
              {/* --- END OF LEAVE TYPE/DATES ROW --- */}

              {/* --- Row 3: Checkbox and Add Button --- */}
              <div className="row-MarriageLeave controls-row-MarriageLeave checkbox-button-row-MarriageLeave">
                 <div className="acknowledgement-checkbox-MarriageLeave">
                    <input
                      type="checkbox"
                      id="acknowledgement-marriage" // Unique ID
                      checked={isAcknowledged}
                      onChange={(e) => setIsAcknowledged(e.target.checked)}
                    />
                    <label htmlFor="acknowledgement-marriage">
                      I acknowledge that this OOO request is for official purpose only.
                    </label>
                 </div>

                 <div className="control-MarriageLeave add-to-list-MarriageLeave">
                   <button type="button" className="add-to-leave-MarriageLeave" onClick={handleAddToLeaveList}>
                     <img src={plusIcon} alt="add" className="add-to-leave-icon-MarriageLeave"/>
                     <p className="add-to-leave-text-MarriageLeave">Add to Leave list</p>
                   </button>
                 </div>
              </div>
               {/* --- END OF CHECKBOX/BUTTON ROW --- */}

            </div> {/* End apply-cancel-container */}


            {/* Reason Section */}
            <div className="reason-section-MarriageLeave">
              <label className="reason-label-MarriageLeave">Reason for Leave</label>
              <textarea
                className="reason-textarea-MarriageLeave"
                placeholder="Enter reason for leave (Max 100 Chars)" // Example placeholder
                maxLength="100"
              />
            </div>

            {/* Comment Section */}
            <div className="comment-section-MarriageLeave">
              <label className="comment-label-MarriageLeave">Comment</label>
              <textarea
                className="comment-textarea-MarriageLeave"
                placeholder="Enter comments (Max 500 Chars)" // Example placeholder
                maxLength="500"
              />
            </div>

            {/* Action Buttons */}
            <div className="action-buttons-MarriageLeave">
              <button className="cancel-blue-button-MarriageLeave" onClick={handleRejectClick}>
                Cancel
              </button>
              <button className="approval-button-MarriageLeave" onClick={handleApprovalClick}>
                Submit
              </button>
            </div>

            {/* View Policies */}
            <div className="view-policies-section-MarriageLeave">
              <img src={viewPoliceIcon} alt="View Policies" className="view-policies-icon-MarriageLeave"/>
              <span className="view-policies-text-MarriageLeave">View Policies</span>
            </div>
          </div> 
        </div> 
      </div> 
    </div> 
  );
}; 

export default MarriageLeaveState1;