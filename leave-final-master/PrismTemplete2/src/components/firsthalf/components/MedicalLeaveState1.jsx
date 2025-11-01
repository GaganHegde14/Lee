import React, { useState } from "react";
import "../styles/MedicalLeaveState1.css";
import Header from "./Header";
import EmployeeProfile from "./EmployeeProfile";
import RequiredInfo from "./CancelLeaveHeader"; // Assuming this is general
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import applyIcon from "../assets/svg/applyicon.svg";
import noteIcon from "../assets/svg/Note.svg";
import dateIcon from "../assets/svg/date_icon.svg";
import plusIcon from "../assets/svg/plus-icon .svg";
import viewPoliceIcon from "../assets/svg/viewpolice.svg";

const MedicalLeaveState1 = () => {
const handleBackClick = () => {
    console.log("Back button clicked");
  };

  const handleClockClick = () => {
    console.log("Clock icon clicked");
  };

  const handleAvatarClick = () => {
    console.log("Avatar clicked");
  };

  const handleNameClick = () => {
    console.log("Name clicked");
  };

  const handleEmailClick = () => {
    console.log("Email clicked");
  };

  const handleRequiredInfoClick = () => {
    console.log("Required Information clicked");
  };

  const handleDesignationClick = () => {
    console.log("Designation clicked");
  };

  const handleDivisionClick = () => {
    console.log("Division clicked");
  };

  const handleLocationClick = () => {
    console.log("Location clicked");
  };

  const handleManagerClick = () => {
    console.log("Manager clicked");
  };

  const handleRejectClick = () => {
    console.log("Reject button clicked");
  };

  const handleApprovalClick = () => {
    console.log("Approval button clicked");
  };

  
  const handleViewPoliciesClick = () => {
    console.log("View Policies clicked");
  };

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
  const [leaveType, setLeaveType] = useState("Medical Leave"); // Default to Medical Leave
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
    <div className="apply-leave-container-MedicalLeave">
      <Header
        breadcrumb="My Workspace >  Leave Approval Request"
        title={
          <span>
            Leave Request or Cancel{" "}
            <span className="employee-submit-text-MedicalLeave">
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

      <div className="apply-leave-section-MedicalLeave">
        <div className="apply-leave-content-MedicalLeave">
          <div className="apply-approval-section-MedicalLeave">
            <div className="section-header-MedicalLeave">
               <div className="section-header-left-MedicalLeave">
                 <img src={applyIcon} alt="Apply" className="apply-icon-MedicalLeave"/>
                 <span className="section-title-MedicalLeave">Apply/Approval Leave</span>
               </div>
               <div className="header-right-controls-MedicalLeave">
                 <span className="leave-balance-text-MedicalLeave">
                    You have <span className="leave-days-highlight-MedicalLeave">60 Days Leaves</span> for Medical Leave {/* Updated days */}
                 </span>
                 <div className="note-wrapper-MedicalLeave">
                   <button className="note-fab-MedicalLeave " onClick={toggleNote} type="button" aria-label="Toggle note">
                     <img src={noteIcon} alt="Note" className="note-icon-MedicalLeave"/>
                   </button>
                   {isNoteOpen && (
                     <div className="note-panel-MedicalLeave" role="dialog" aria-label="Note">
                       <button type="button" className="note-close-MedicalLeave" aria-label="Close note" onClick={() => setIsNoteOpen(false)}>×</button>
                       <div className="note-panel-header-MedicalLeave">Note:</div>
                       <ul className="note-list-MedicalLeave">
                          <li>Medical Leave can be availed, without exhausting your allotted leaves. Minimum cover of <strong>7 days</strong> including intervening holidays. <strong>50%</strong> of basic to be paid during this period. Hard copy of the medical certificate to be submitted to HR before approval.</li> {/* Updated Note Text */}
                       </ul>
                     </div>
                   )}
                 </div>
               </div>
            </div>
            <div className="apply-cancel-container-MedicalLeave">
              {/* Row 1: Request Type and Day Type */}
              <div className="row-MedicalLeave request-and-day-MedicalLeave">
                <div className="request-type-section-MedicalLeave">
                  <label className="request-type-label-MedicalLeave">Request Type</label>
                  <div className="request-type-options-MedicalLeave">
                    <label className="radio-option-MedicalLeave">
                      <input type="radio" name="requestType" value="apply" checked={requestType === "apply"} onChange={() => setRequestType("apply")}/>
                      <span className="radio-text-MedicalLeave">Apply Leave</span>
                    </label>
                    <label className="radio-option-MedicalLeave">
                      <input type="radio" name="requestType" value="cancel" checked={requestType === "cancel"} onChange={() => setRequestType("cancel")}/>
                      <span className="radio-text-MedicalLeave">Cancel Leave</span>
                    </label>
                  </div>
                </div>
                <div className="day-type-section-MedicalLeave">
                  <label className="request-type-label-MedicalLeave">Day Type</label>
                  <div className="request-type-options-MedicalLeave">
                     <label className="radio-option-MedicalLeave">
                       <input type="radio" name="dayType" value="full" checked={dayType === "full"} onChange={() => setDayType("full")}/>
                       <span className="radio-text-MedicalLeave">Full day</span>
                     </label>
                     <label className="radio-option-MedicalLeave">
                       <input type="radio" name="dayType" value="first" checked={dayType === "first"} onChange={() => setDayType("first")}/>
                       <span className="radio-text-MedicalLeave">First Half</span>
                     </label>
                     <label className="radio-option-MedicalLeave">
                       <input type="radio" name="dayType" value="second" checked={dayType === "second"} onChange={() => setDayType("second")}/>
                       <span className="radio-text-MedicalLeave">Second Half</span>
                     </label>
                  </div>
                </div>
              </div>

              {/* Row 2: Leave Type, From Date, To Date */}
              <div className="row-MedicalLeave controls-row-MedicalLeave three-col-layout-MedicalLeave">
                <div className="control-MedicalLeave">
                  <label className="control-label-MedicalLeave">Leave Type</label>
                  <select
                    className="control-select-MedicalLeave"
                    value={leaveType}
                    onChange={(e) => setLeaveType(e.target.value)}
                  >
                    <option>Medical Leave</option>
                    <option>Auto Suggest</option>
                    <option>CL</option>
                    <option>SL</option>
                    <option>PL</option>
                  </select>
                </div>

                <div className="control-MedicalLeave">
                  <label className="control-label-MedicalLeave">From Date</label>
                  <div className="date-input-MedicalLeave">
                    <DatePicker
                      selected={fromDate}
                      onChange={(date) => setFromDate(date)}
                      dateFormat="dd-MMM-yyyy"
                      placeholderText="dd-mmm-yyyy"
                      className="date-native-MedicalLeave"
                    />
                    <div className="date-button-MedicalLeave">
                      <img src={dateIcon} alt="calendar" className="date-icon-MedicalLeave"/>
                    </div>
                  </div>
                </div>

                <div className="control-MedicalLeave">
                  <label className="control-label-MedicalLeave">To Date</label>
                  <div className="date-input-MedicalLeave">
                    <DatePicker
                      selected={toDate}
                      onChange={(date) => setToDate(date)}
                      dateFormat="dd-MMM-yyyy"
                      placeholderText="dd-mmm-yyyy"
                      className="date-native-MedicalLeave"
                      minDate={fromDate}
                    />
                    <div className="date-button-MedicalLeave">
                      <img src={dateIcon} alt="calendar" className="date-icon-MedicalLeave"/>
                    </div>
                  </div>
                </div>
              </div>
              {/* --- END OF LEAVE TYPE/DATES ROW --- */}

              {/* --- Row 3: Checkbox and Add Button --- */}
              {/* Restored the original combined row structure */}
              <div className="row-MedicalLeave controls-row-MedicalLeave checkbox-button-row-MedicalLeave">
                 <div className="acknowledgement-checkbox-MedicalLeave">
                    <input
                      type="checkbox"
                      id="acknowledgement-medical"
                      checked={isAcknowledged}
                      onChange={(e) => setIsAcknowledged(e.target.checked)}
                    />
                    <label htmlFor="acknowledgement-medical">
                      I acknowledge that this OOO request is for official purpose only.
                    </label>
                 </div>

                 <div className="control-MedicalLeave add-to-list-MedicalLeave">
                   <button type="button" className="add-to-leave-MedicalLeave" onClick={handleAddToLeaveList}>
                     <img src={plusIcon} alt="add" className="add-to-leave-icon-MedicalLeave"/>
                     <p className="add-to-leave-text-MedicalLeave">Add to Leave list</p>
                   </button>
                 </div>
              </div>
               {/* --- END OF CHECKBOX/BUTTON ROW --- */}

            </div> {/* End apply-cancel-container */}

            <div className="reason-section-MedicalLeave">
              <label className="reason-label-MedicalLeave">Reason for Leave</label>
              <textarea
                className="reason-textarea-MedicalLeave"
                placeholder="Work on Weekend for Project deployment" // Updated placeholder
                maxLength="100"
              />
            </div>

            <div className="comment-section-MedicalLeave">
              <label className="comment-label-MedicalLeave">Comment</label>
              <textarea
                className="comment-textarea-MedicalLeave"
                placeholder="I have an important personal matter to attend at my Home town."
                maxLength="500"
              />
            </div>

            <div className="action-buttons-MedicalLeave">
              <button className="cancel-blue-button-MedicalLeave" onClick={handleRejectClick}>
                Cancel
              </button>
              <button className="approval-button-MedicalLeave" onClick={handleApprovalClick}>
                Submit
              </button>
            </div>

            <div className="view-policies-section-MedicalLeave">
              <img src={viewPoliceIcon} alt="View Policies" className="view-policies-icon-MedicalLeave"/>
              <span className="view-policies-text-MedicalLeave">View Policies</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MedicalLeaveState1;// End component function

