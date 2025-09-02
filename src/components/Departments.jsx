import React, { useState } from "react";
import { FaEdit } from 'react-icons/fa';
import { AiFillDelete } from 'react-icons/ai';

const Departments = () => {
  const [departments, setDepartments] = useState([
    { id: 1, head: "Joan Dyer", dept: "Web Development", employees: 40, avatar: "" },
    { id: 2, head: "Ryan Randall", dept: "Accounts", employees: 48, avatar: "" },
    { id: 3, head: "Phil Glover", dept: "Support", employees: 15, avatar: "" },
    { id: 4, head: "Victor Rampling", dept: "App Development", employees: 39, avatar: "" },
    { id: 5, head: "Sally Graham", dept: "Recruiter", employees: 12, avatar: "" },
    { id: 6, head: "Robert Anderson", dept: "Admin", employees: 8, avatar: "" },
  ]);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ id: null, head: "", dept: "", employees: "" });

  // Pagination
  const [page, setPage] = useState(1);
  const perPage = 5;
  const filtered = departments.filter(
    (d) =>
      d.head.toLowerCase().includes(search.toLowerCase()) ||
      d.dept.toLowerCase().includes(search.toLowerCase())
  );
  const totalPages = Math.ceil(filtered.length / perPage);
  const data = filtered.slice((page - 1) * perPage, page * perPage);

  const handleAdd = () => {
    if (form.head && form.dept && form.employees) {
      if (form.id) {
        // update
        setDepartments(
          departments.map((d) => (d.id === form.id ? { ...form, avatar: d.avatar } : d))
        );
      } else {
        // new add
        setDepartments([
          ...departments,
          { ...form, id: Date.now(), avatar: "👤" },
        ]);
      }
      setForm({ id: null, head: "", dept: "", employees: "" });
      setShowModal(false);
    }
  };

  const handleEdit = (dept) => {
    setForm(dept);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    setDepartments(departments.filter((d) => d.id !== id));
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Departments</h1>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-800 flex items-center gap-2"
          onClick={() => {
            setForm({ id: null, head: "", dept: "", employees: "" });
            setShowModal(true);
          }}
        >
           Add Departments
        </button>
      </div>

      {/* Search */}
      <div className="flex justify-between items-center mb-2">
        <div>
          Show{" "}
          <select
            className="border rounded p-1"
            value={perPage}
            onChange={(e) => setPage(1)}
          >
            <option>5</option>
            <option>10</option>
          </select>{" "}
          entries
        </div>
        <input
          type="text"
          placeholder="Search..."
          className="border rounded p-1"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white shadow rounded">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-2">#</th>
              <th className="p-2">Department Head</th>
              <th className="p-2">Department Name</th>
              <th className="p-2">Employee UnderWork</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d, i) => (
              <tr key={d.id} className="border-b">
                <td className="p-2">{(page - 1) * perPage + i + 1}</td>
                <td className="p-2 flex items-center gap-2">
                  <span>{d.avatar}</span>
                  <span className="font-semibold text-blue-800">{d.head}</span>
                </td>
                <td className="p-2">{d.dept}</td>
                <td className="p-2">{d.employees}</td>
                <td className="p-2 flex gap-2">
                  <button
                    className="text-green-600"
                    onClick={() => handleEdit(d)}
                  >
                    <FaEdit />
                  </button>
                  <button
                    className="text-red-600"
                    onClick={() => handleDelete(d.id)}
                  >
                    <AiFillDelete />
                  </button>
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center p-4">
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-2">
        <p>
          Showing {(page - 1) * perPage + 1} to{" "}
          {Math.min(page * perPage, filtered.length)} of {filtered.length} entries
        </p>
        <div className="flex gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className={`px-3 py-1 rounded ${
              page === 1 ? "bg-gray-300" : "bg-blue-700 text-white"
            }`}
          >
            Previous
          </button>
          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className={`px-3 py-1 rounded ${
              page === totalPages ? "bg-gray-300" : "bg-blue-700 text-white"
            }`}
          >
            Next
          </button>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">
                {form.id ? "Edit Department" : "Department Add"}
              </h2>
              <button onClick={() => setShowModal(false)}>❌</button>
            </div>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Department Name"
                value={form.dept}
                onChange={(e) => setForm({ ...form, dept: e.target.value })}
                className="border rounded p-2 w-full"
              />
              <input
                type="text"
                placeholder="Department Head"
                value={form.head}
                onChange={(e) => setForm({ ...form, head: e.target.value })}
                className="border rounded p-2 w-full"
              />
              <input
                type="number"
                placeholder="Employee UnderWork"
                value={form.employees}
                onChange={(e) => setForm({ ...form, employees: e.target.value })}
                className="border rounded p-2 w-full"
              />
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button
                className="bg-gray-400 text-white px-4 py-2 rounded"
                onClick={() => setShowModal(false)}
              >
                Done
              </button>
              <button
                className="bg-purple-700 text-white px-4 py-2 rounded"
                onClick={handleAdd}
              >
                {form.id ? "Update" : "Add"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Departments;
