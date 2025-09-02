import React, { useState } from "react";

const initialEmployees = [
  { id: 1, name: "Amit Sharma", checkIn: null, checkOut: null },
  { id: 2, name: "Hani Patel", checkIn: null, checkOut: null },
];

function calculateWorkingHours(checkIn, checkOut) {
  if (!checkIn || !checkOut) return "—";
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diffMs = end - start;
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  return `${hours}h ${minutes}m`;
}

function getStatus(checkIn, checkOut) {
  if (!checkIn) return "Absent";
  if (checkIn && !checkOut) return "Working";
  return "Present";
}

export default function AttendanceTable() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [editName, setEditName] = useState("");
  const [editId, setEditId] = useState(null);

  // Clock In
  const handleClockIn = (id) => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === id ? { ...emp, checkIn: new Date(), checkOut: null } : emp
      )
    );
  };

  // Clock Out
  const handleClockOut = (id) => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === id ? { ...emp, checkOut: new Date() } : emp
      )
    );
  };

  // Delete Employee
  const handleDelete = (id) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
  };

  // Edit Employee
  const handleEdit = (id, name) => {
    setEditId(id);
    setEditName(name);
  };

  const handleSave = () => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === editId ? { ...emp, name: editName } : emp
      )
    );
    setEditId(null);
    setEditName("");
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Employee Attendance</h2>
      <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="px-4 py-2 border-b">Name</th>
            <th className="px-4 py-2 border-b">Check In</th>
            <th className="px-4 py-2 border-b">Check Out</th>
            <th className="px-4 py-2 border-b">Working Hours</th>
            <th className="px-4 py-2 border-b">Status</th>
            <th className="px-4 py-2 border-b">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => {
            const status = getStatus(emp.checkIn, emp.checkOut);
            return (
              <tr key={emp.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 border-b">
                  {editId === emp.id ? (
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="border px-2 py-1 rounded"
                    />
                  ) : (
                    emp.name
                  )}
                </td>
                <td className="px-4 py-2 border-b">
                  {emp.checkIn ? new Date(emp.checkIn).toLocaleTimeString() : "—"}
                </td>
                <td className="px-4 py-2 border-b">
                  {emp.checkOut ? new Date(emp.checkOut).toLocaleTimeString() : "—"}
                </td>
                <td className="px-4 py-2 border-b">
                  {calculateWorkingHours(emp.checkIn, emp.checkOut)}
                </td>
                <td className="px-4 py-2 border-b">
                  <span
                    className={`px-2 py-1 rounded text-sm ${
                      status === "Present"
                        ? "bg-green-100 text-green-700"
                        : status === "Working"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {status}
                  </span>
                </td>
                <td className="px-4 py-2 border-b space-x-2">
                  {editId === emp.id ? (
                    <button
                      onClick={handleSave}
                      className="px-3 py-1 bg-green-500 text-white rounded"
                    >
                      Save
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => handleClockIn(emp.id)}
                        className="px-3 py-1 bg-blue-500 text-white rounded"
                      >
                        Clock In
                      </button>
                      <button
                        onClick={() => handleClockOut(emp.id)}
                        className="px-3 py-1 bg-indigo-500 text-white rounded"
                      >
                        Clock Out
                      </button>
                      <button
                        onClick={() => handleEdit(emp.id, emp.name)}
                        className="px-3 py-1 bg-yellow-500 text-white rounded"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(emp.id)}
                        className="px-3 py-1 bg-red-500 text-white rounded"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
