import React, { useState } from "react";
import "../styles/OutOfOfficeState1.css";
import Header from "./Header";
import EmployeeProfile from "./EmployeeProfile";
import RequiredInfo from "./CancelLeaveHeader"; 

import applyIcon from "../assets/svg/applyicon.svg";
import noteIcon from "../assets/svg/Note.svg";

import plusIcon from "../assets/svg/plus-icon .svg";
import viewPoliceIcon from "../assets/svg/viewpolice.svg";

const OutOfOfficeState1 = () => {
  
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
  const [leaveType, setLeaveType] = useState("Out of Office");
  const [subCategory, setSubCategory] = useState("Training/Seminar/Conference");
  const [subCategoryName, setSubCategoryName] = useState("sub-category name");
  const [isNoteOpen, setIsNoteOpen] = useState(false);
  const [isAcknowledged, setIsAcknowledged] = useState(false);

  const toggleNote = () => setIsNoteOpen((p) => !p);

  const handleAddToLeaveList = () => {
    console.log("Add to Leave list clicked", {
        requestType,
        dayType,
        leaveType,
        subCategory,
        subCategoryName,
     });
  };


  return (
    <div className="apply-leave-container-OutOfOffice">
      <Header
          breadcrumb="My Workspace >  Leave Approval Request"
          title={
            <span>
              Leave Request or Cancel{" "}
              <span className="employee-submit-text-OutOfOffice">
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

      <div className="apply-leave-section-OutOfOffice">
        <div className="apply-leave-content-OutOfOffice">
          <div className="apply-approval-section-OutOfOffice">
            <div className="section-header-OutOfOffice">
               <div className="section-header-left-OutOfOffice">
                 <img src={applyIcon} alt="Apply" className="apply-icon-OutOfOffice"/>
                 <span className="section-title-OutOfOffice">Apply/Approval Leave</span>
               </div>
               <div className="header-right-controls-OutOfOffice">
                 <div className="note-wrapper-OutOfOffice">
                   <button className="note-fab-OutOfOffice " onClick={toggleNote} type="button" aria-label="Toggle note">
                     <img src={noteIcon} alt="Note" className="note-icon-OutOfOffice"/>
                   </button>
                   {isNoteOpen && (
                     <div className="note-panel-OutOfOffice" role="dialog" aria-label="Note">
                       <button type="button" className="note-close-OutOfOffice" aria-label="Close note" onClick={() => setIsNoteOpen(false)}>×</button>
                       <div className="note-panel-header-OutOfOffice">Note:</div>
                       <ul className="note-list-OutOfOffice">
                         <li>When user selects a Suggest <strong>Auto leave type</strong>, the system generates and suggests auto leave types so the user can use those leaves, and they can edit or delete the leave type.</li>
                       </ul>
                     </div>
                   )}
                 </div>
               </div>
            </div>
            <div className="apply-cancel-container-OutOfOffice">
              {/* Row 1: Request Type and Day Type */}
              <div className="row-OutOfOffice request-and-day-OutOfOffice">
                <div className="request-type-section-OutOfOffice">
                  <label className="request-type-label-OutOfOffice">Request Type</label>
                  <div className="request-type-options-OutOfOffice">
                    <label className="radio-option-OutOfOffice">
                      <input type="radio" name="requestType" value="apply" checked={requestType === "apply"} onChange={() => setRequestType("apply")}/>
                      <span className="radio-text-OutOfOffice">Apply Leave</span>
                    </label>
                    <label className="radio-option-OutOfOffice">
                      <input type="radio" name="requestType" value="cancel" checked={requestType === "cancel"} onChange={() => setRequestType("cancel")}/>
                      <span className="radio-text-OutOfOffice">Cancel Leave</span>
                    </label>
                  </div>
                </div>
                <div className="day-type-section-OutOfOffice">
                  <label className="request-type-label-OutOfOffice">Day Type</label>
                  <div className="request-type-options-OutOfOffice">
                     <label className="radio-option-OutOfOffice">
                       <input type="radio" name="dayType" value="full" checked={dayType === "full"} onChange={() => setDayType("full")}/>
                       <span className="radio-text-OutOfOffice">Full day</span>
                     </label>
                     <label className="radio-option-OutOfOffice">
                       <input type="radio" name="dayType" value="first" checked={dayType === "first"} onChange={() => setDayType("first")}/>
                       <span className="radio-text-OutOfOffice">First Half</span>
                     </label>
                     <label className="radio-option-OutOfOffice">
                       <input type="radio" name="dayType" value="second" checked={dayType === "second"} onChange={() => setDayType("second")}/>
                       <span className="radio-text-OutOfOffice">Second Half</span>
                     </label>
                  </div>
                </div>
              </div>

              {/* Row 2: Leave Type, Sub Category, Sub Category Name */}
              <div className="row-OutOfOffice controls-row-OutOfOffice three-col-layout-OutOfOffice">
                <div className="control-OutOfOffice">
                  <label className="control-label-OutOfOffice">Leave Type</label>
                  <select
                    className="control-select-OutOfOffice"
                    value={leaveType}
                    onChange={(e) => setLeaveType(e.target.value)}
                  >
                    <option>Out of Office</option>
                    <option>Auto Suggest</option>
                    <option>CL</option>
                  </select>
                </div>

                <div className="control-OutOfOffice">
                  <label className="control-label-OutOfOffice">Sub Categories</label>
                  <select
                    className="control-select-OutOfOffice"
                    value={subCategory}
                    onChange={(e) => setSubCategory(e.target.value)}
                  >
                    <option>Training/Seminar/Conference</option>
                    <option>Meeting</option>
                    <option>Client Visit</option>
                  </select>
                </div>

                <div className="control-OutOfOffice">
                  <label className="control-label-OutOfOffice">Sub Category Name</label>
                   <input
                     type="text"
                     className="control-input-OutOfOffice"
                     value={subCategoryName}
                     onChange={(e) => setSubCategoryName(e.target.value)}
                     placeholder="sub-category name"
                   />
                </div>
              </div>
              {/* --- END OF LEAVE TYPE/SUB CAT ROW --- */}

              

              {/* --- Row 3: Checkbox and Add Button --- */}
              <div className="row-OutOfOffice controls-row-OutOfOffice checkbox-button-row-OutOfOffice">
                 <div className="acknowledgement-checkbox-OutOfOffice">
                    <input
                      type="checkbox"
                      id="acknowledgement-ooo" // Unique ID
                      checked={isAcknowledged}
                      onChange={(e) => setIsAcknowledged(e.target.checked)}
                    />
                    <label htmlFor="acknowledgement-ooo">
                      I acknowledge that this OOO request is for official purpose only.
                    </label>
                 </div>

                 <div className="control-OutOfOffice add-to-list-OutOfOffice">
                   <button type="button" className="add-to-leave-OutOfOffice" onClick={handleAddToLeaveList}>
                     <img src={plusIcon} alt="add" className="add-to-leave-icon-OutOfOffice"/>
                     <p className="add-to-leave-text-OutOfOffice">Add to Leave list</p>
                   </button>
                 </div>
              </div>
               {/* --- END OF CHECKBOX/BUTTON ROW --- */}

            </div> {/* End apply-cancel-container */}


            {/* Reason Section */}
            <div className="reason-section-OutOfOffice">
              <label className="reason-label-OutOfOffice">Reason for Leave</label>
              <textarea
                className="reason-textarea-OutOfOffice"
                placeholder="Work on Weekend for Project deployment" // Updated placeholder
                maxLength="100"
              />
            </div>

            {/* Comment Section */}
            <div className="comment-section-OutOfOffice">
              <label className="comment-label-OutOfOffice">Comment</label>
              <textarea
                className="comment-textarea-OutOfOffice"
                placeholder="I have an important personal matter to attend at my Home town." // Updated placeholder
                maxLength="500"
              />
            </div>

            {/* Action Buttons */}
            <div className="action-buttons-OutOfOffice">
              <button className="cancel-blue-button-OutOfOffice" onClick={handleRejectClick}>
                Cancel
              </button>
              <button className="approval-button-OutOfOffice" onClick={handleApprovalClick}>
                Submit
              </button>
            </div>

            {/* View Policies */}
            <div className="view-policies-section-OutOfOffice">
              <img src={viewPoliceIcon} alt="View Policies" className="view-policies-icon-OutOfOffice"/>
              <span className="view-policies-text-OutOfOffice">View Policies</span>
            </div>
          </div> 
        </div> 
      </div> 
    </div> 
  ); 
}; 

export default OutOfOfficeState1;