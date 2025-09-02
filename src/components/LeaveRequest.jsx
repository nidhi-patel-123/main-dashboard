import React, { useState } from "react";
import { Download, Plus, Trash2 } from "lucide-react";

const initialLeaves = [
  {
    id: 1,
    employee: "Sarah Johnson",
    type: "Vacation",
    from: "May 10, 2023",
    to: "May 15, 2023",
    days: 6,
    status: "Pending",
  },
  {
    id: 2,
    employee: "Michael Brown",
    type: "Sick Leave",
    from: "May 3, 2023",
    to: "May 4, 2023",
    days: 2,
    status: "Approved",
  },
  {
    id: 3,
    employee: "Emily Davis",
    type: "Personal",
    from: "May 8, 2023",
    to: "May 8, 2023",
    days: 1,
    status: "Approved",
  },
  {
    id: 4,
    employee: "David Wilson",
    type: "Vacation",
    from: "May 20, 2023",
    to: "May 27, 2023",
    days: 8,
    status: "Pending",
  },
];

export default function LeaveRequest() {
  const [leaves, setLeaves] = useState(initialLeaves);
  const [filter, setFilter] = useState("All");

  const handleStatusChange = (id, newStatus) => {
    setLeaves(
      leaves.map((leave) =>
        leave.id === id ? { ...leave, status: newStatus } : leave
      )
    );
  };

  // Delete leave
  const handleDelete = (id) => {
    setLeaves(leaves.filter((leave) => leave.id !== id));
  };

  // const handleExport = () => {
  //   const csv = [
  //     ["Employee", "Leave Type", "From", "To", "Days", "Status"],
  //     ...leaves.map((l) => [
  //       l.employee,
  //       l.type,
  //       l.from,
  //       l.to,
  //       l.days,
  //       l.status,
  //     ]),
  //   ]
  //     .map((row) => row.join(","))
  //     .join("\n");

  //   const blob = new Blob([csv], { type: "text/csv" });
  //   const link = document.createElement("a");
  //   link.href = URL.createObjectURL(blob);
  //   link.download = "leave_requests.csv";
  //   link.click();
  // };

  const filteredLeaves =
    filter === "All" ? leaves : leaves.filter((l) => l.status === filter);

  return (
    <div className="p-6 bg-white shadow rounded-lg">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Leave Management</h2>
        <div className="flex gap-3">
     
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b mb-6">
        {["All", "Pending", "Approved", "Rejected"].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`pb-2 px-2 text-sm font-medium ${
              filter === tab
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600"
            }`}
          >
            {tab} Requests
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Employee</th>
              <th className="p-2 border">Leave Type</th>
              <th className="p-2 border">From</th>
              <th className="p-2 border">To</th>
              <th className="p-2 border">Days</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredLeaves.map((leave) => (
              <tr key={leave.id} className="text-center">
                <td className="p-2 border">{leave.employee}</td>
                <td className="p-2 border">
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      leave.type === "Vacation"
                        ? "bg-green-100 text-green-700"
                        : leave.type === "Sick Leave"
                        ? "bg-red-100 text-red-700"
                        : leave.type === "Unpaid Leave"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {leave.type}
                  </span>
                </td>
                <td className="p-2 border">{leave.from}</td>
                <td className="p-2 border">{leave.to}</td>
                <td className="p-2 border">{leave.days}</td>
                <td className="p-2 border">
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      leave.status === "Approved"
                        ? "bg-green-100 text-green-700"
                        : leave.status === "Rejected"
                        ? "bg-red-100 text-red-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {leave.status}
                  </span>
                </td>
                <td className="p-2 border flex justify-center gap-2">
  {leave.status === "Pending" && (
    <>
      <button
        onClick={() => handleStatusChange(leave.id, "Approved")}
        className="bg-green-100 text-green-800 px-3 py-1 rounded-md text-xs font-medium hover:bg-green-200"
      >
        Approve
      </button>
      <button
        onClick={() => handleStatusChange(leave.id, "Rejected")}
        className="bg-red-100 text-red-800 px-3 py-1 rounded-md text-xs font-medium hover:bg-red-200"
      >
        Reject
      </button>
    </>
  )}
  <button className="bg-blue-100 text-blue-800 px-3 py-1 rounded-md text-xs font-medium hover:bg-blue-200">
    View
  </button>
  <button
    onClick={() => handleDelete(leave.id)}
    className="bg-gray-100 text-gray-800 px-3 py-1 rounded-md text-xs font-medium hover:bg-gray-200"
  >
    Delete
  </button>
</td>

              </tr>
            ))}
          </tbody>
        </table>

        {filteredLeaves.length === 0 && (
          <p className="text-center py-6 text-gray-500">No leave requests.</p>
        )}
      </div>
    </div>
  );
}
