import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "../styles/SpecialLeaveState1.css";
import Header from "./Header";
import EmployeeProfile from "./EmployeeProfile";
import RequiredInfo from "./CancelLeaveHeader";
import TransferWorkflow from "./TransferWorkflow";
import applyIcon from "../assets/svg/applyicon.svg";
import noteIcon from "../assets/svg/Note.svg";
import dateIcon from "../assets/svg/date_icon.svg";
import plusIcon from "../assets/svg/plus-icon .svg";
import deleteIcon from "../assets/svg/delete-icon.svg";
import viewPoliceIcon from "../assets/svg/viewpolice.svg";


const SpecialLeaveState1 = () => {
    // Event handlers for all clickable components
    const handleBackClick = () => {
        console.log("Back button clicked");
        // Add your navigation logic here
    };

    const handleClockClick = () => {
        console.log("Clock icon clicked");
        // Add your clock/time logic here
    };

    const handleAvatarClick = () => {
        console.log("Avatar clicked");
        // Add your avatar click logic here
    };

    const handleNameClick = () => {
        console.log("Name clicked");
        // Add your name click logic here
    };

    const handleEmailClick = () => {
        console.log("Email clicked");
        // Add your email click logic here
    };

    const handleRequiredInfoClick = () => {
        console.log("Required Information clicked");
        // Add your required info click logic here
    };

    const handleDesignationClick = () => {
        console.log("Designation clicked");
        // Add your designation click logic here
    };

    const handleDivisionClick = () => {
        console.log("Division clicked");
        // Add your division click logic here
    };

    const handleLocationClick = () => {
        console.log("Location clicked");
        // Add your location click logic here
    };

    const handleManagerClick = () => {
        console.log("Manager clicked");
        // Add your manager click logic here
    };

    const handleRejectClick = () => {
        console.log("Reject button clicked");
        // Add your reject logic here
    };

    const handleApprovalClick = () => {
        console.log("Approval button clicked");
        // Add your approval logic here
    };

    const handleTransferWFClick = () => {
        console.log("Transfer WF clicked");
        // Add your transfer workflow logic here
    };

    const handleViewPoliciesClick = () => {
        console.log("View Policies clicked");
        // Add your view policies logic here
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
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [clMonth, setClMonth]=useState("March");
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
        <div className="apply-leave-container-SpecialLeave">
            <Header
                breadcrumb="My Workspace >  Leave Approval Request"
                title={
                    <span>
                        Leave Request or Cancel{" "}
                        <span className="employee-submit-text-SpecialLeave">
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

            {/* Leave Balance Overview component */}
            <RequiredInfo onClick={handleRequiredInfoClick} />

            <div className="apply-leave-section-SpecialLeave">
                <div className="apply-leave-content-SpecialLeave">
                    <div className="apply-approval-section-SpecialLeave">
                        <div className="section-header-SpecialLeave">
                            <div className="section-header-left-SpecialLeave">
                                <img
                                    src={applyIcon}
                                    alt="Apply"
                                    className="apply-icon-SpecialLeave"
                                />
                                <span className="section-title-SpecialLeave">
                                    Apply/Approval Leave
                                </span>
                            </div>
                            <div className="header-right-controls-SpecialLeave">
                                <span className="leave-balance-text-SpecialLeave">
                                    You have{' '}
                                    <span className="leave-days-highlight-SpecialLeave">10 Days Leaves</span>
                                    {' '}
                                    for Medical Leave
                                </span>
                                <div className="note-wrapper-SpecialLeave">
                                    <button
                                        className="note-fab-SpecialLeave "
                                        onClick={toggleNote}
                                        type="button"
                                        aria-label="Toggle note"
                                    >
                                        <img
                                            src={noteIcon}
                                            alt="Note"
                                            className="note-icon-SpecialLeave"
                                        />
                                    </button>

                                    {isNoteOpen && (
                                        <div
                                            className="note-panel-SpecialLeave"
                                            role="dialog"
                                            aria-label="Note"
                                        >
                                            <button
                                                type="button"
                                                className="note-close-SpecialLeave"
                                                aria-label="Close note"
                                                onClick={() => setIsNoteOpen(false)}
                                            >
                                                ×
                                            </button>
                                            <div className="note-panel-header-SpecialLeave">Note:</div>
                                            <ul className="note-list-SpecialLeave">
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
                            </div>
                        </div>
                        <div className="apply-cancel-container-SpecialLeave">
                            {/* Row 1: Request Type and Day Type */}
                            <div className="row-SpecialLeave request-and-day-SpecialLeave">
                                <div className="request-type-section-SpecialLeave">
                                    <label className="request-type-label-SpecialLeave">
                                        Request Type
                                    </label>
                                    <div className="request-type-options-SpecialLeave">
                                        <label className="radio-option-SpecialLeave">
                                            <input
                                                type="radio"
                                                name="requestType"
                                                value="apply"
                                                checked={requestType === "apply"}
                                                onChange={() => setRequestType("apply")}
                                            />
                                            <span className="radio-text-SpecialLeave">Apply Leave</span>
                                        </label>
                                        <label className="radio-option-SpecialLeave">
                                            <input
                                                type="radio"
                                                name="requestType"
                                                value="cancel"
                                                checked={requestType === "cancel"}
                                                onChange={() => setRequestType("cancel")}
                                            />
                                            <span className="radio-text-SpecialLeave">Cancel Leave</span>
                                        </label>
                                    </div>
                                </div>

                                <div className="day-type-section-SpecialLeave">
                                    <label className="request-type-label-SpecialLeave">
                                        Day Type
                                    </label>
                                    <div className="request-type-options-SpecialLeave">
                                        <label className="radio-option-SpecialLeave">
                                            <input
                                                type="radio"
                                                name="dayType"
                                                value="full"
                                                checked={dayType === "full"}
                                                onChange={() => setDayType("full")}
                                            />
                                            <span className="radio-text-SpecialLeave">Full day</span>
                                        </label>
                                        <label className="radio-option-SpecialLeave">
                                            <input
                                                type="radio"
                                                name="dayType"
                                                value="first"
                                                checked={dayType === "first"}
                                                onChange={() => setDayType("first")}
                                            />
                                            <span className="radio-text-SpecialLeave">First Half</span>
                                        </label>
                                        <label className="radio-option-SpecialLeave">
                                            <input
                                                type="radio"
                                                name="dayType"
                                                value="second"
                                                checked={dayType === "second"}
                                                onChange={() => setDayType("second")}
                                            />
                                            <span className="radio-text-SpecialLeave">Second Half</span>
                                        </label>
                                    </div>
                                </div>
                            </div>

                            {/* Row 2: Leave Type and CL for Month */}
                            <div className="row-SpecialLeave controls-row-SpecialLeave">
                                <div className="control-SpecialLeave">
                                    <label className="control-label-SpecialLeave">Leave Type</label>
                                    <select
                                        className="control-select-SpecialLeave"
                                        value={leaveType}
                                        onChange={(e) => setLeaveType(e.target.value)}
                                    >
                                        {/* Add more options based on your requirements */}
                                        <option>Special leave for Women</option>
                                        <option>CL</option>
                                        <option>SL</option>
                                        <option>PL</option>
                                        <option>Paternity Leave</option>
                                    </select>
                                </div>

                                {/* New CL for Month Dropdown */}
                                <div className="control-SpecialLeave">
                                    <label className="control-label-SpecialLeave">CL for Month</label>
                                    <select
                                        className="control-select-SpecialLeave"
                                        value={clMonth}
                                        onChange={(e) => setClMonth(e.target.value)}
                                    >
                                        <option>Month</option> {/* Placeholder */}
                                        <option>January</option>
                                        <option>February</option>
                                        <option>March</option>
                                        <option>April</option>
                                        <option>May</option>
                                        <option>June</option>
                                        <option>July</option>
                                        <option>August</option>
                                        <option>September</option>
                                        <option>October</option>
                                        <option>November</option>
                                        <option>December</option>
                                    </select>
                                </div>
                                {/* Empty div to fill grid space if needed, adjust based on your grid-template-columns */}
                                <div></div>
                                <div></div>
                            </div>

                            {/* Row 3: From Date, To Date, and Add Button */}
                            <div className="row-SpecialLeave controls-row-SpecialLeave">
                                <div className="control-SpecialLeave">
                                    <label className="control-label-SpecialLeave">From Date</label>
                                    <div className="date-input-SpecialLeave">
                                        <DatePicker
                                            selected={fromDate}
                                            onChange={(date) => setFromDate(date)}
                                            dateFormat="dd-MMM-yyyy" // Updated format from Figma
                                            placeholderText="dd-mmm-yyyy"
                                            className="date-native-SpecialLeave"
                                        />
                                        <div className="date-button-SpecialLeave">
                                            <img
                                                src={dateIcon}
                                                alt="calendar"
                                                className="date-icon-SpecialLeave"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="control-SpecialLeave">
                                    <label className="control-label-SpecialLeave">To Date</label>
                                    <div className="date-input-SpecialLeave">
                                        <DatePicker
                                            selected={toDate}
                                            onChange={(date) => setToDate(date)}
                                            dateFormat="dd-MMM-yyyy" // Updated format from Figma
                                            placeholderText="dd-mmm-yyyy"
                                            className="date-native-SpecialLeave"
                                            minDate={fromDate}
                                        />
                                        <div className="date-button-SpecialLeave">
                                            <img
                                                src={dateIcon}
                                                alt="calendar"
                                                className="date-icon-SpecialLeave"
                                            />
                                        </div>
                                    </div>
                                </div>

                               
                                
                                {/* Add to list button moved here */}
                                <div className="control-SpecialLeave add-to-list-SpecialLeave">
                                    <button
                                        type="button"
                                        className="add-to-leave-SpecialLeave"
                                        onClick={handleAddToLeaveList}
                                    >
                                        <img
                                            src={plusIcon}
                                            alt="add"
                                            className="add-to-leave-icon-SpecialLeave"
                                        />
                                        <p className="add-to-leave-text-SpecialLeave">
                                            {" "}
                                            Add to Leave list
                                        </p>
                                    </button>
                                </div>
                            </div>
                        </div> {/* End apply-cancel-container */}

                        {/* Checkbox */}
                        <div className="acknowledgement-checkbox-SpecialLeave">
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

                        {/* Reason */}
                        <div className="reason-section-SpecialLeave">
                            <label className="reason-label-SpecialLeave">
                                Reason for Leave
                            </label>
                            <textarea
                                className="reason-textarea-SpecialLeave"
                                placeholder="Work on Weekend for Project deployment" // Updated placeholder
                                // defaultValue="Work on Weekend for Project deployment"
                                maxLength="100" // Assuming max length, adjust if needed
                            />
                        </div>

                        {/* Comment */}
                        <div className="comment-section-SpecialLeave">
                            <label className="comment-label-SpecialLeave">
                                Comment
                            </label>
                            <textarea
                                className="comment-textarea-SpecialLeave"
                                placeholder="I have an important personal matter to attend at my Home town."
                                defaultValue="I have an important personal matter to attend at my Home town."
                                maxLength="500"
                            />
                        </div>

                        {/* Action Buttons */}
                        <div className="action-buttons-SpecialLeave">
                            <button
                                className="cancel-blue-button-SpecialLeave"
                                onClick={handleRejectClick}
                            >
                                Cancel
                            </button>
                            <button
                                className="approval-button-SpecialLeave"
                                onClick={handleApprovalClick}
                            >
                                Submit
                            </button>
                        </div>

                        {/* View Policies */}
                        <div className="view-policies-section-SpecialLeave">
                            <img
                                src={viewPoliceIcon}
                                alt="View Policies"
                                className="view-policies-icon-SpecialLeave"
                            />
                            <span className="view-policies-text-SpecialLeave">
                                View Policies
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SpecialLeaveState1;
