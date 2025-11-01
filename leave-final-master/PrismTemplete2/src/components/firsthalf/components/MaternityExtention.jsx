import React, { useState } from "react";

import "../styles/MaternityExtention.css";
import Header from "./Header";
import EmployeeProfile from "./EmployeeProfile";
import RequiredInfo from "./CancelLeaveHeader";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import applyIcon from "../assets/svg/applyicon.svg";
import noteIcon from "../assets/svg/Note.svg";
import dateIcon from "../assets/svg/date_icon.svg";
import plusIcon from "../assets/svg/plus-icon .svg";
import uploadIcon from "../assets/svg/upload-icon.svg"; 
import ellipseIcon from "../assets/svg/Ellipse.svg";
import downloadIcon from "../assets/svg/icon.svg";
import viewPoliceIcon from "../assets/svg/viewpolice.svg";

// Renamed component
const MaternityExtention = () => {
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

    const handleViewPoliciesClick = () => {
        console.log("View Policies clicked");
    };

    // Handler for file upload (basic example)
    const handleFileUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            console.log("File selected:", file.name);
            // Add logic to store or process the file
        }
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
    const [leaveType, setLeaveType] = useState("Maternity Extension");
    const [isNoteOpen, setIsNoteOpen] = useState(false);
    const [fromDate, setFromDate] = useState(null);
    const [toDate, setToDate] = useState(null);

    const [isAcknowledged, setIsAcknowledged] = useState(false);
    const [fileName, setFileName] = useState("Choose File"); // State for file name display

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

    // Handler for file upload display
    const handleFileUploadDisplay = (event) => {
        const file = event.target.files[0];
        if (file) {
            console.log("File selected:", file.name);
            setFileName(file.name); // Update state with the selected file name
            // Add logic to store or process the file
        } else {
            setFileName("PDF/JPEG < Max 1MB"); // Reset if no file is chosen
        }
    };


    return (
        <div className="apply-leave-container-Maternity">
      <Header
          breadcrumb="My Workspace >  Leave Approval Request"
          title={
            <span>
              Leave Request or Cancel{" "}
              <span className="employee-submit-text-Maternity">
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

      <div className="apply-leave-section-Maternity">
        <div className="apply-leave-content-Maternity">
          <div className="apply-approval-section-Maternity">
            <div className="section-header-Maternity">
               <div className="section-header-left-Maternity">
                 <img src={applyIcon} alt="Apply" className="apply-icon-Maternity"/>
                 <span className="section-title-Maternity">Apply/Approval Leave</span>
               </div>
               <div className="header-right-controls-Maternity">
                 <span className="leave-balance-text-Maternity">
                    You have <span className="leave-days-highlight-Maternity">30 Days Leaves</span> for Maternity Extension
                 </span>
                 <div className="note-wrapper-Maternity">
                   <button className="note-fab-Maternity " onClick={toggleNote} type="button" aria-label="Toggle note">
                     <img src={noteIcon} alt="Note" className="note-icon-Maternity"/>
                   </button>
                   {isNoteOpen && (
                     <div className="note-panel-Maternity" role="dialog" aria-label="Note">
                       <button type="button" className="note-close-Maternity" aria-label="Close note" onClick={() => setIsNoteOpen(false)}>×</button>
                       <div className="note-panel-header-Maternity">Note:</div>
                       <ul className="note-list-Maternity">
                         <li>When user selects a Suggest <strong>Auto leave type</strong>, the system generates and suggests auto leave types so the user can use those leaves, and they can edit or delete the leave type.</li>
                       </ul>
                     </div>
                   )}
                 </div>
               </div>
            </div>
            <div className="apply-cancel-container-Maternity">
              {/* Row 1: Request Type and Day Type */}
              <div className="row-Maternity request-and-day-Maternity">
                <div className="request-type-section-Maternity">
                  <label className="request-type-label-Maternity">Request Type</label>
                  <div className="request-type-options-Maternity">
                    <label className="radio-option-Maternity">
                      <input type="radio" name="requestType" value="apply" checked={requestType === "apply"} onChange={() => setRequestType("apply")}/>
                      <span className="radio-text-Maternity">Apply Leave</span>
                    </label>
                    <label className="radio-option-Maternity">
                      <input type="radio" name="requestType" value="cancel" checked={requestType === "cancel"} onChange={() => setRequestType("cancel")}/>
                      <span className="radio-text-Maternity">Cancel Leave</span>
                    </label>
                  </div>
                </div>
                <div className="day-type-section-Maternity">
                  <label className="request-type-label-Maternity">Day Type</label>
                  <div className="request-type-options-Maternity">
                     <label className="radio-option-Maternity">
                       <input type="radio" name="dayType" value="full" checked={dayType === "full"} onChange={() => setDayType("full")}/>
                       <span className="radio-text-Maternity">Full day</span>
                     </label>
                     <label className="radio-option-Maternity">
                       <input type="radio" name="dayType" value="first" checked={dayType === "first"} onChange={() => setDayType("first")}/>
                       <span className="radio-text-Maternity">First Half</span>
                     </label>
                     <label className="radio-option-Maternity">
                       <input type="radio" name="dayType" value="second" checked={dayType === "second"} onChange={() => setDayType("second")}/>
                       <span className="radio-text-Maternity">Second Half</span>
                     </label>
                  </div>
                </div>
              </div>

              {/* Row 2: Leave Type, From Date, To Date */}
              <div className="row-Maternity controls-row-Maternity three-col-layout-Maternity">
                <div className="control-Maternity">
                  <label className="control-label-Maternity">Leave Type</label>
                  <select
                    className="control-select-Maternity"
                    value={leaveType}
                    onChange={(e) => setLeaveType(e.target.value)}
                  >
                    <option>Maternity Extension</option>
                    <option>Special leave for Women</option>
                    <option>CL</option>
                    <option>SL</option>
                    <option>PL</option>
                  </select>
                </div>

                <div className="control-Maternity">
                  <label className="control-label-Maternity">From Date</label>
                  <div className="date-input-Maternity">
                    <DatePicker
                      selected={fromDate}
                      onChange={(date) => setFromDate(date)}
                      dateFormat="dd-MMM-yyyy"
                      placeholderText="dd-mmm-yyyy"
                      className="date-native-Maternity"
                    />
                    <div className="date-button-Maternity">
                      <img src={dateIcon} alt="calendar" className="date-icon-Maternity"/>
                    </div>
                  </div>
                </div>

                <div className="control-Maternity">
                  <label className="control-label-Maternity">To Date</label>
                  <div className="date-input-Maternity">
                    <DatePicker
                      selected={toDate}
                      onChange={(date) => setToDate(date)}
                      dateFormat="dd-MMM-yyyy"
                      placeholderText="dd-mmm-yyyy"
                      className="date-native-Maternity"
                      minDate={fromDate}
                    />
                    <div className="date-button-Maternity">
                      <img src={dateIcon} alt="calendar" className="date-icon-Maternity"/>
                    </div>
                  </div>
                </div>
              </div>

              {/* Row 3: File Upload and Add Button */}
              <div className="row-Maternity controls-row-Maternity upload-button-row-Maternity">
                <div className="control-Maternity file-upload-control-Maternity">
                    <label className="control-label-Maternity">
                      Proof of Maternity Leave Extension{' '}
                      <span className="required-asterisk-Maternity">*</span>
                    </label>
                    <label htmlFor="file-upload-maternity" className="file-upload-wrapper-Maternity">
                        <input
                            id="file-upload-maternity"
                            type="file"
                            onChange={handleFileUploadDisplay}
                            accept=".pdf,.jpeg,.jpg"
                            style={{ display: 'none' }}
                        />
                        <div className="file-upload-content-Maternity">
                            <div className="file-upload-icon-area-Maternity">
                               {/* Background Ellipse */}
                               <img
                                  src={ellipseIcon}
                                  alt=""
                                  className="upload-bg-ellipse-Maternity"
                               />
                               {/* Foreground Cloud Icon */}
                               <img
                                  src={downloadIcon}
                                  alt="Upload cloud"
                                  className="upload-fg-icon-Maternity"
                               />
                            </div>
                            <div className="file-upload-text-Maternity">
                                <span className={`choose-file-text-Maternity ${fileName ? 'file-chosen' : ''}`}>
                                    {fileName ? fileName : 'Choose File'}
                                </span>
                                <span className="file-format-info-Maternity">PDF format • Max. 4MB</span>
                            </div>
                        </div>
                        <span className="file-upload-button-Maternity">
                            <img src={uploadIcon} alt="Upload" /> Upload
                        </span>
                    </label>
                </div>

                <div className="control-Maternity add-to-list-Maternity">
                  <button type="button" className="add-to-leave-Maternity" onClick={handleAddToLeaveList}>
                    <img src={plusIcon} alt="add" className="add-to-leave-icon-Maternity"/>
                    <p className="add-to-leave-text-Maternity">Add to Leave list</p>
                  </button>
                </div>
              </div>
            </div> {/* End apply-cancel-container */}

            <div className="acknowledgement-checkbox-Maternity">
              <input
                type="checkbox"
                id="acknowledgement-maternity"
                checked={isAcknowledged}
                onChange={(e) => setIsAcknowledged(e.target.checked)}
              />
              <label htmlFor="acknowledgement-maternity">
                I acknowledge that this OOO request is for official purpose only.
              </label>
            </div>

            <div className="reason-section-Maternity">
              <label className="reason-label-Maternity">Reason for Leave</label>
              <textarea
                className="reason-textarea-Maternity"
                placeholder="Work on Weekend for Project deployment"
                maxLength="100"
              />
            </div>

            <div className="comment-section-Maternity">
              <label className="comment-label-Maternity">Comment</label>
              <textarea
                className="comment-textarea-Maternity"
                placeholder="I have an important personal matter to attend at my Home town."
                defaultValue="I have an important personal matter to attend at my Home town."
                maxLength="500"
              />
            </div>

            <div className="action-buttons-Maternity">
              <button className="cancel-blue-button-Maternity" onClick={handleRejectClick}>
                Cancel
              </button>
              <button className="approval-button-Maternity" onClick={handleApprovalClick}>
                Submit
              </button>
            </div>

            <div className="view-policies-section-Maternity">
              <img src={viewPoliceIcon} alt="View Policies" className="view-policies-icon-Maternity"/>
              <span className="view-policies-text-Maternity">View Policies</span>
            </div>
          </div> 
        </div> 
      </div> 
    </div> 
  ); 
}; 

export default MaternityExtention;