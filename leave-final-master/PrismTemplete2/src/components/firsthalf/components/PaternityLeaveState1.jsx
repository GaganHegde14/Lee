import React, { useState } from "react";
import "../styles/PaternityLeave.css"; // I recommend renaming your CSS file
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

const PaternityLeaveState1 = () => {
  // Event handlers for all clickable components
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

  const handleTransferWFClick = () => {
    console.log("Transfer WF clicked");
  };

  const handleViewPoliciesClick = () => {
    console.log("View Policies clicked");
  };

  // Employee data object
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
  const [leaveType, setLeaveType] = useState("Auto Suggest");
  const [isNoteOpen, setIsNoteOpen] = useState(false);
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [DOB, setDOB] = useState(null);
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
    <div className="apply-leave-container-Paternity">
      <Header
        breadcrumb="My Workspace >  Leave Approval Request"
        title={
          <span>
            Leave Request or Cancel{" "}
            <span className="employee-submit-text-Paternity">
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

      <div className="apply-leave-section-Paternity">
        <div className="apply-leave-content-Paternity">
          <div className="apply-approval-section-Paternity">
            <div className="section-header-Paternity">
              <div className="section-header-left-Paternity">
                <img
                  src={applyIcon}
                  alt="Apply"
                  className="apply-icon-Paternity"
                />
                <span className="section-title-Paternity">
                  Apply/Approval Leave
                </span>
              </div>
              <div className="header-right-controls-Paternity">
                {/* Add your new text element here */}
                <span className="leave-balance-text-Paternity">
                  You have{' '}
                  <span className="leave-days-highlight-Paternity">10 Days Leaves</span>
                  {' '}
                  for Medical Leave
                </span>
                <div className="note-wrapper-Paternity">
                  <button
                    className="note-fab-Paternity "
                    onClick={toggleNote}
                    type="button"
                    aria-label="Toggle note"
                  >
                    <img
                      src={noteIcon}
                      alt="Note"
                      className="note-icon-Paternity"
                    />
                  </button>


                  {isNoteOpen && (
                    <div
                      className="note-panel-Paternity"
                      role="dialog"
                      aria-label="Note"
                    >
                      <button
                        type="button"
                        className="note-close-Paternity"
                        aria-label="Close note"
                        onClick={() => setIsNoteOpen(false)}
                      >
                        ×
                      </button>
                      <div className="note-panel-header-Paternity">Note:</div>
                      <ul className="note-list-Paternity">
                        <li>
                          When user selects a Suggest{" "}
                          <strong>Auto leave type</strong>, the system generates
                          and suggests auto leave types so the user can use those
                          leaves, and they can edit or delete the leave type.
                        </li>
                      </ul>
                    </div>
                  )}
                </div>
                {/* --- END: Wrapper --- */}
              </div>
            </div>
            <div className="apply-cancel-container-Paternity">
              <div className="row-Paternity request-and-day-Paternity">
                <div className="request-type-section-Paternity">
                  <label className="request-type-label-Paternity">
                    Request Type
                  </label>
                  <div className="request-type-options-Paternity">
                    <label className="radio-option-Paternity">
                      <input
                        type="radio"
                        name="requestType"
                        value="apply"
                        checked={requestType === "apply"}
                        onChange={() => setRequestType("apply")}
                      />
                      <span className="radio-text-Paternity">Apply Leave</span>
                    </label>
                    <label className="radio-option-Paternity">
                      <input
                        type="radio"
                        name="requestType"
                        value="cancel"
                        checked={requestType === "cancel"}
                        onChange={() => setRequestType("cancel")}
                      />
                      <span className="radio-text-Paternity">Cancel Leave</span>
                    </label>
                  </div>
                </div>

                <div className="day-type-section-Paternity">
                  <label className="request-type-label-Paternity">
                    Day Type
                  </label>
                  <div className="request-type-options-Paternity">
                    <label className="radio-option-Paternity">
                      <input
                        type="radio"
                        name="dayType"
                        value="full"
                        checked={dayType === "full"}
                        onChange={() => setDayType("full")}
                      />
                      <span className="radio-text-Paternity">Full day</span>
                    </label>
                    <label className="radio-option-Paternity">
                      <input
                        type="radio"
                        name="dayType"
                        value="first"
                        checked={dayType === "first"}
                        onChange={() => setDayType("first")}
                      />
                      <span className="radio-text-Paternity">First Half</span>
                    </label>
                    <label className="radio-option-Paternity">
                      <input
                        type="radio"
                        name="dayType"
                        value="second"
                        checked={dayType === "second"}
                        onChange={() => setDayType("second")}
                      />
                      <span className="radio-text-Paternity">Second Half</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="row-Paternity controls-row-Paternity">
                <div className="control-Paternity">
                  <label className="control-label-Paternity">Leave Type</label>
                  <select
                    className="control-select-Paternity"
                    value={leaveType}
                    onChange={(e) => setLeaveType(e.target.value)}
                  >
                    <option>Auto Suggest</option>
                    <option>CL</option>
                    <option>SL</option>
                    <option>PL</option>
                    <option>Special Leave</option>
                  </select>
                </div>

                <div className="control-Paternity">
                  <label className="control-label-Paternity">From Date</label>
                  <div className="date-input-Paternity">
                    <DatePicker
                      selected={fromDate}
                      onChange={(date) => setFromDate(date)}
                      dateFormat="dd/MMM/yyyy"
                      placeholderText="dd-mmm-yyyy"
                      className="date-native-Paternity"
                    />
                    <div className="date-button-Paternity">
                      <img
                        src={dateIcon}
                        alt="calendar"
                        className="date-icon-Paternity"
                      />
                    </div>
                  </div>
                </div>

                <div className="control-Paternity">
                  <label className="control-label-Paternity">To Date</label>
                  <div className="date-input-Paternity">
                    <DatePicker
                      selected={toDate}
                      onChange={(date) => setToDate(date)}
                      dateFormat="dd/MMM/yyyy"
                      placeholderText="dd-mmm-yyyy"
                      className="date-native-Paternity"
                      minDate={fromDate}
                    />
                    <div className="date-button-Paternity">
                      <img
                        src={dateIcon}
                        alt="calendar"
                        className="date-icon-Paternity"
                      />
                    </div>
                  </div>
                </div>
              </div>
              {/* --- END OF FIRST CONTROLS ROW --- */}

              {/* --- START OF DOB AND BUTTON ROW --- */}
              <div className="row-Paternity controls-row-Paternity">
                {/* Column 1: Date of Birth */}
                <div className="control-Paternity"> {/* Changed from Date-Paternity */}
                  <label className="control-label-Paternity">Date of birth</label>
                  <div className="date-input-Paternity">
                    <DatePicker
                      selected={DOB}
                      onChange={(date) => setDOB(date)}
                      dateFormat="dd/MM/yyyy"
                      placeholderText="dd/mm/yyyy"
                      className="date-native-Paternity"
                    />
                    <div className="date-button-Paternity">
                      <img
                        src={dateIcon}
                        alt="calendar"
                        className="date-icon-Paternity"
                      />
                    </div>
                  </div>
                </div>



                {/* Column 4: Add to list button */}
                <div className="control-Paternity add-to-list-Paternity">
                  <button
                    type="button"
                    className="add-to-leave-Paternity"
                    onClick={handleAddToLeaveList}
                  >
                    <img
                      src={plusIcon}
                      alt="add"
                      className="add-to-leave-icon-Paternity"
                    />
                    <p className="add-to-leave-text-Paternity">
                      {" "}
                      Add to Leave list
                    </p>
                  </button>
                </div>
              </div>
            </div>{" "}
            {/* This closing div was missing */}


            <div className="acknowledgement-checkbox-Paternity">
              <input
                type="checkbox"
                id="acknowledgement"
                checked={isAcknowledged}
                onChange={(e) => setIsAcknowledged(e.target.checked)}
              />
              <label htmlFor="acknowledgement">
                I acknowledge that this OOO request is for official purpose only.
              </label>
            </div>


            <div className="reason-section-Paternity">
              <label className="reason-label-Paternity">
                Reason for leave
              </label>
              <textarea
                className="reason-textarea-Paternity"
                placeholder="I have an important personal matter to attend at my Home town."
                defaultValue="I have an important personal matter to attend at my Home town."
                maxLength="100"
              />
            </div>
            <div className="comment-section-Paternity">
              <label className="comment-label-Paternity">
                Comment 
              </label>
              <textarea
                className="comment-textarea-Paternity"
                placeholder="I have an important personal matter to attend at my Home town."
                defaultValue="I have an important personal matter to attend at my Home town."
                maxLength="500"
              />
            </div>
            <div className="action-buttons-Paternity">
              <button
                className="cancel-blue-button-Paternity"
                onClick={handleRejectClick}
              >
                Cancel
              </button>
              <button
                className="approval-button-Paternity"
                onClick={handleApprovalClick}
              >
                Submit
              </button>
            </div>
            <div className="view-policies-section-Paternity">
              <img
                src={viewPoliceIcon}
                alt="View Policies"
                className="view-policies-icon-Paternity"
              />
              <span className="view-policies-text-Paternity">
                View Policies
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaternityLeaveState1;