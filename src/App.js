import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/DashboardStats";
// import EmployeeAdd from "./components/EmployeeAdd";
// import EmployeeList from "./components/EmployeeList";
import Attendance from "./pages/Attendance";
import LeaveRequest from "./components/LeaveRequest";
import Projects from "./components/Projects";
import Departments from "./components/Departments";
import Payroll from "./components/Payroll";
// import Reports from "./components/Reports";
import Settings from "./components/Settings";
import Header from "./components/Header";
import Employees from "./pages/Employees";
import AdminLogin from "./pages/AdminLogin";

function App() {
  // Centralized state for employees
  // const [employees, setEmployees] = useState([]);

  return (
    <Router>
      {/* <AdminLogin/> */}
      <div className="flex">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* Header on top */}
          <Header />

          {/* Page Content */}
          <div className="flex-1 p-6 bg-gray-100">
            <Routes>
              <Route path="/" element={<Dashboard />} />

              {/* Employees */}
              {/* <Route
                path="/employees/add"
                element={<EmployeeAdd employees={employees} setEmployees={setEmployees} />}
              />
              <Route
                path="/employees/list"
                element={<EmployeeList employees={employees} />}
              /> */}

              {/* Other Pages */}
              <Route path="/employee" element={<Employees />} />
              <Route path="/attendance" element={<Attendance />} />
              <Route path="/leave" element={<LeaveRequest />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/departments" element={<Departments />} />
              <Route path="/payroll" element={<Payroll />} />
              {/* <Route path="/reports" element={<Reports />} /> */}
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
