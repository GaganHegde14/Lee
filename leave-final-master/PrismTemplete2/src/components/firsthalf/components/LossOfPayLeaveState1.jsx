import React, { useState } from "react";
import "../styles/LossOfPayLeaveState1.css";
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

const LossOfPayLeaveState1 = () => {
  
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
  const [leaveType, setLeaveType] = useState("Loss of Pay");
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
    <div className="apply-leave-container-LossOfPay">
      <Header
          breadcrumb="My Workspace >  Leave Approval Request"
          title={
            <span>
              Leave Request or Cancel{" "}
              <span className="employee-submit-text-LossOfPay">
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

      <div className="apply-leave-section-LossOfPay">
        <div className="apply-leave-content-LossOfPay">
          <div className="apply-approval-section-LossOfPay">
            <div className="section-header-LossOfPay">
               <div className="section-header-left-LossOfPay">
                 <img src={applyIcon} alt="Apply" className="apply-icon-LossOfPay"/>
                 <span className="section-title-LossOfPay">Apply/Approval Leave</span>
               </div>
               <div className="header-right-controls-LossOfPay">
                 {/* Removed leave balance text */}
                 <div className="note-wrapper-LossOfPay">
                   <button className="note-fab-LossOfPay " onClick={toggleNote} type="button" aria-label="Toggle note">
                     <img src={noteIcon} alt="Note" className="note-icon-LossOfPay"/>
                   </button>
                   {isNoteOpen && (
                     <div className="note-panel-LossOfPay" role="dialog" aria-label="Note">
                       <button type="button" className="note-close-LossOfPay" aria-label="Close note" onClick={() => setIsNoteOpen(false)}>×</button>
                       <div className="note-panel-header-LossOfPay">Note:</div>
                       <ul className="note-list-LossOfPay">
                         <li>When user selects a Suggest <strong>Auto leave type</strong>, the system generates and suggests auto leave types so the user can use those leaves, and they can edit or delete the leave type.</li>
                       </ul>
                     </div>
                   )}
                 </div>
               </div>
            </div>
            <div className="apply-cancel-container-LossOfPay">
              {/* Row 1: Request Type and Day Type */}
              <div className="row-LossOfPay request-and-day-LossOfPay">
                <div className="request-type-section-LossOfPay">
                  <label className="request-type-label-LossOfPay">Request Type</label>
                  <div className="request-type-options-LossOfPay">
                    <label className="radio-option-LossOfPay">
                      <input type="radio" name="requestType" value="apply" checked={requestType === "apply"} onChange={() => setRequestType("apply")}/>
                      <span className="radio-text-LossOfPay">Apply Leave</span>
                    </label>
                    <label className="radio-option-LossOfPay">
                      <input type="radio" name="requestType" value="cancel" checked={requestType === "cancel"} onChange={() => setRequestType("cancel")}/>
                      <span className="radio-text-LossOfPay">Cancel Leave</span>
                    </label>
                  </div>
                </div>
                <div className="day-type-section-LossOfPay">
                  <label className="request-type-label-LossOfPay">Day Type</label>
                  <div className="request-type-options-LossOfPay">
                     <label className="radio-option-LossOfPay">
                       <input type="radio" name="dayType" value="full" checked={dayType === "full"} onChange={() => setDayType("full")}/>
                       <span className="radio-text-LossOfPay">Full day</span>
                     </label>
                     <label className="radio-option-LossOfPay">
                       <input type="radio" name="dayType" value="first" checked={dayType === "first"} onChange={() => setDayType("first")}/>
                       <span className="radio-text-LossOfPay">First Half</span>
                     </label>
                     <label className="radio-option-LossOfPay">
                       <input type="radio" name="dayType" value="second" checked={dayType === "second"} onChange={() => setDayType("second")}/>
                       <span className="radio-text-LossOfPay">Second Half</span>
                     </label>
                  </div>
                </div>
              </div>

              {/* Row 2: Leave Type, From Date, To Date */}
              <div className="row-LossOfPay controls-row-LossOfPay three-col-layout-LossOfPay">
                <div className="control-LossOfPay">
                  <label className="control-label-LossOfPay">Leave Type</label>
                  <select
                    className="control-select-LossOfPay"
                    value={leaveType}
                    onChange={(e) => setLeaveType(e.target.value)}
                  >
                    <option>Loss of Pay</option>
                    <option>Auto Suggest</option>
                    <option>CL</option>
                    <option>SL</option>
                    <option>PL</option>
                    {/* Add other relevant types */}
                  </select>
                </div>

                <div className="control-LossOfPay">
                  <label className="control-label-LossOfPay">From Date</label>
                  <div className="date-input-LossOfPay">
                    <DatePicker
                      selected={fromDate}
                      onChange={(date) => setFromDate(date)}
                      dateFormat="dd-MMM-yyyy" // Example format, adjust if needed
                      placeholderText="dd-mmm-yyyy"
                      className="date-native-LossOfPay"
                    />
                    <div className="date-button-LossOfPay">
                      <img src={dateIcon} alt="calendar" className="date-icon-LossOfPay"/>
                    </div>
                  </div>
                </div>

                <div className="control-LossOfPay">
                  <label className="control-label-LossOfPay">To Date</label>
                  <div className="date-input-LossOfPay">
                    <DatePicker
                      selected={toDate}
                      onChange={(date) => setToDate(date)}
                      dateFormat="dd-MMM-yyyy" // Example format, adjust if needed
                      placeholderText="dd-mmm-yyyy"
                      className="date-native-LossOfPay"
                      minDate={fromDate}
                    />
                    <div className="date-button-LossOfPay">
                      <img src={dateIcon} alt="calendar" className="date-icon-LossOfPay"/>
                    </div>
                  </div>
                </div>
              </div>
              {/* --- END OF LEAVE TYPE/DATES ROW --- */}

              {/* --- Row 3: Checkbox and Add Button --- */}
              <div className="row-LossOfPay controls-row-LossOfPay checkbox-button-row-LossOfPay">
                 <div className="acknowledgement-checkbox-LossOfPay">
                    <input
                      type="checkbox"
                      id="acknowledgement-lop" // Unique ID
                      checked={isAcknowledged}
                      onChange={(e) => setIsAcknowledged(e.target.checked)}
                    />
                    <label htmlFor="acknowledgement-lop">
                      I acknowledge that this OOO request is for official purpose only.
                    </label>
                 </div>

                 <div className="control-LossOfPay add-to-list-LossOfPay">
                   <button type="button" className="add-to-leave-LossOfPay" onClick={handleAddToLeaveList}>
                     <img src={plusIcon} alt="add" className="add-to-leave-icon-LossOfPay"/>
                     <p className="add-to-leave-text-LossOfPay">Add to Leave list</p>
                   </button>
                 </div>
              </div>
               {/* --- END OF CHECKBOX/BUTTON ROW --- */}

            </div> {/* End apply-cancel-container */}


            {/* Reason Section */}
            <div className="reason-section-LossOfPay">
              <label className="reason-label-LossOfPay">Reason for Leave</label>
              <textarea
                className="reason-textarea-LossOfPay"
                placeholder="Enter reason for leave (Max 100 Chars)" // Example placeholder
                maxLength="100"
              />
            </div>

            {/* Comment Section */}
            <div className="comment-section-LossOfPay">
              <label className="comment-label-LossOfPay">Comment</label>
              <textarea
                className="comment-textarea-LossOfPay"
                placeholder="Enter comments (Max 500 Chars)" // Example placeholder
                maxLength="500"
              />
            </div>

            {/* Action Buttons */}
            <div className="action-buttons-LossOfPay">
              <button className="cancel-blue-button-LossOfPay" onClick={handleRejectClick}>
                Cancel
              </button>
              <button className="approval-button-LossOfPay" onClick={handleApprovalClick}>
                Submit
              </button>
            </div>

            {/* View Policies */}
            <div className="view-policies-section-LossOfPay">
              <img src={viewPoliceIcon} alt="View Policies" className="view-policies-icon-LossOfPay"/>
              <span className="view-policies-text-LossOfPay">View Policies</span>
            </div>
          </div> {/* End apply-approval-section */}
        </div> {/* End apply-leave-content */}
      </div> {/* End apply-leave-section */}
    </div> // End apply-leave-container
  ); // End return statement
}; // End component function

export default LossOfPayLeaveState1;