import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashboardView from "./components/DashboardView";
import LeaveReportView from "./components/LeaveReportView";
import LeaveReportPage2 from "./components/LeaveReportPage2";
import LeaveReportPage3 from "./components/LeaveReportPage3";
import LeaveReportPage4 from "./components/LeaveReportPage4";
import LeaveReportPage5 from "./components/LeaveReportPage5";
import LeaveReportPage6 from "./components/LeaveReportPage6";
import LeaveReportPage7 from "./components/LeaveReportPage7";
import LeaveReportPage8 from "./components/LeaveReportPage8";
import LeaveReportPage9 from "./components/LeaveReportPage9";
import LeaveReportPage10 from "./components/LeaveReportPage10";
import LeaveReportPage11 from "./components/LeaveReportPage11";
import LeaveReportPage12 from "./components/LeaveReportPage12";
import LeaveReportPage13 from "./components/LeaveReportPage13";
import LeaveReportPage14 from "./components/LeaveReportPage14";
import LeaveReportPage15 from "./components/LeaveReportPage15";
import "./index.css";

import PaternityLeave from "./components/PaternityLeave.jsx";
import ApplyLeave from "./components/ApplyLeave.jsx";
import CancelLeave from "./components/CancelLeave.jsx";

import Navbar from "./components/Navbar.jsx";
import Avatars from "./components/Avatars.jsx";

import ApplyLeave2 from "./components/firsthalf/components/ApplyLeave2.jsx";
import CancelLeave2 from "./components/firsthalf/components/CancelLeave2.jsx";
import Leave_Balance from "./components/firsthalf/components/Leave_Balance.jsx";
import Leave_state1 from "./components/firsthalf/components/Leave_state1.jsx";
import PaternityLeaveState1 from "./components/firsthalf/components/PaternityLeaveState1.jsx";
import SpecialLeaveState1 from "./components/firsthalf/components/SpecialLeaveState1";
import MaternityExtention from "./components/firsthalf/components/MaternityExtention.jsx";
import MedicalLeaveState1 from "./components/firsthalf/components/MedicalLeaveState1.jsx";
import LossOfPayLeaveState1 from "./components/firsthalf/components/LossOfPayLeaveState1.jsx";
import MarriageLeaveState1 from "./components/firsthalf/components/MarriageLeaveState1.jsx";
import OutOfOfficeState1 from "./components/firsthalf/components/OutOfOfficeState1.jsx";

import Workflow1Page from "./components/secondhalf/pages/Workflow1/index.jsx";
import Workflow2Page from "./components/secondhalf/pages/Workflow2/index.jsx";
import Workflow3Page from "./components/secondhalf/pages/Workflow3/index.jsx";
import Workflow4Page from "./components/secondhalf/pages/Workflow4/index.jsx";

import App1 from "./components/thirdhalf/App1.jsx";
import Page1 from "./components/thirdhalf/components/Page1.jsx";
import Page2 from "./components/thirdhalf/components/Page2.jsx";
import Page3 from "./components/thirdhalf/components/Page3.jsx";
import Page4 from "./components/thirdhalf/components/Page4.jsx";

const Page = ({ initialLeaveType }) => {
  return (
    <>
      <Navbar />
      <Avatars initialLeaveType={initialLeaveType} />
    </>
  );
};

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<DashboardView />} />
        <Route path="/1" element={<LeaveReportView />} />
        <Route
          path="/Leave Request_Auto Apply_State2_Report"
          element={<LeaveReportPage2 />}
        />
        <Route
          path="/Leave Request_Comp Off_State2_Report"
          element={<LeaveReportPage3 />}
        />
        <Route
          path="/Leave Request_Restricted Holiday / Flexi Holiday_State2_Report"
          element={<LeaveReportPage4 />}
        />
        <Route
          path="/Leave Request_Compassionate / Bereavement Leave _State2_Report"
          element={<LeaveReportPage5 />}
        />
        <Route path="/6" element={<LeaveReportPage6 />} />
        <Route path="/7" element={<LeaveReportPage7 />} />
        <Route path="/8" element={<LeaveReportPage8 />} />
        <Route path="/9" element={<LeaveReportPage9 />} />
        <Route path="/10" element={<LeaveReportPage10 />} />
        <Route path="/11" element={<LeaveReportPage11 />} />
        <Route path="/12" element={<LeaveReportPage12 />} />
        <Route path="/13" element={<LeaveReportPage13 />} />
        <Route path="/14" element={<LeaveReportPage14 />} />
        <Route path="/15" element={<LeaveReportPage15 />} />
        <Route
          path="/CancelLeave"
          element={
            <div className="app">
              <CancelLeave />
            </div>
          }
        />
        <Route
          path="/ApplyLeave"
          element={
            <div className="app">
              <ApplyLeave />
            </div>
          }
        />
        <Route
          path="/PaternityLeave"
          element={
            <div className="app">
              <PaternityLeave />
            </div>
          }
        />

        <Route
          path="/outofoffice"
          element={<Page initialLeaveType="out-of-office" />}
        />
        <Route
          path="/leave/long-service"
          element={<Page initialLeaveType="long-service-leave" />}
        />
        <Route
          path="/leave/compassionate"
          element={<Page initialLeaveType="compassionate-bereavement" />}
        />
        <Route
          path="/leave/restricted-flexi"
          element={<Page initialLeaveType="restricted-flexi-holiday" />}
        />
        <Route
          path="/leave/comp-off"
          element={<Page initialLeaveType="comp-off" />}
        />

        <Route path="/Leave_state1" element={<Leave_state1 />} />
        <Route path="/ApplyLeave2" element={<ApplyLeave2 />} />
        <Route path="/Leave_Balance" element={<Leave_Balance />} />
        <Route path="/Paternity_state1" element={<PaternityLeaveState1 />} />
        <Route path="/SpecialLeave" element={<SpecialLeaveState1 />} />
        <Route path="/MaternityExtention" element={<MaternityExtention />} />
        <Route path="/Medical_Leave" element={<MedicalLeaveState1 />} />
        <Route path="/LossOfPay" element={<LossOfPayLeaveState1 />} />
        <Route path="/MarriageLeave" element={<MarriageLeaveState1 />} />
        <Route path="/OutOfOffice" element={<OutOfOfficeState1 />} />

        {/* Full-width workflow pages - no .app wrapper */}
        <Route
          path="/MedicalLeaveManagerApproval"
          element={<Workflow1Page />}
        />
        <Route path="/MedicalLeaveHRApproval" element={<Workflow2Page />} />
        <Route path="/MaternityLeaveHRApproval" element={<Workflow3Page />} />
        <Route
          path="/MaternityLeaveManagerApproval"
          element={<Workflow4Page />}
        />

        <Route path="/Study_Time_Off" element={<Page4 />} />
        <Route path="/Leave_State2" element={<Page3 />} />
        <Route path="/Leave1_State1" element={<App1 />} />
        <Route path="/Leave2_State1" element={<Page2 />} />
        <Route path="/Commissioning_Mother" element={<Page1 />} />
      </Routes>
    </Router>
  );
}
