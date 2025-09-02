import React, { useState } from "react";
import { FaEdit } from 'react-icons/fa';
import { AiFillDelete } from 'react-icons/ai';

const Payroll = () => {
  const [payrolls, setPayrolls] = useState([
    { id: 1, name: "Joan Dyer", basic: 40000, allowance: 5000, deduction: 2000 },
    { id: 2, name: "Ryan Randall", basic: 35000, allowance: 4000, deduction: 1500 },
    { id: 3, name: "Phil Glover", basic: 30000, allowance: 3500, deduction: 1200 },
  ]);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ id: null, name: "", basic: "", allowance: "", deduction: "" });

  // Salary calculation
  const calcNet = (basic, allowance, deduction) =>
    parseInt(basic || 0) + parseInt(allowance || 0) - parseInt(deduction || 0);

  const filtered = payrolls.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = () => {
    if (form.name && form.basic) {
      if (form.id) {
        setPayrolls(
          payrolls.map((p) => (p.id === form.id ? form : p))
        );
      } else {
        setPayrolls([
          ...payrolls,
          { ...form, id: Date.now() },
        ]);
      }
      setForm({ id: null, name: "", basic: "", allowance: "", deduction: "" });
      setShowModal(false);
    }
  };

  const handleEdit = (p) => {
    setForm(p);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    setPayrolls(payrolls.filter((p) => p.id !== id));
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Payroll</h1>
        <button
          className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800 flex items-center gap-2"
          onClick={() => {
            setForm({ id: null, name: "", basic: "", allowance: "", deduction: "" });
            setShowModal(true);
          }}
        >
           Add Payroll
        </button>
      </div>

      {/* Search */}
      <div className="flex justify-between items-center mb-2">
        <div></div>
        <input
          type="text"
          placeholder="Search Employee..."
          className="border rounded p-1"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white shadow rounded">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b bg-gray-100">
              <th className="p-2">#</th>
              <th className="p-2">Employee</th>
              <th className="p-2">Basic Salary</th>
              <th className="p-2">Allowance</th>
              <th className="p-2">Deduction</th>
              <th className="p-2">Net Salary</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, i) => (
              <tr key={p.id} className="border-b">
                <td className="p-2">{i + 1}</td>
                <td className="p-2 font-semibold">{p.name}</td>
                <td className="p-2">₹{p.basic}</td>
                <td className="p-2">₹{p.allowance}</td>
                <td className="p-2">₹{p.deduction}</td>
                <td className="p-2 font-bold text-green-700">
                  ₹{calcNet(p.basic, p.allowance, p.deduction)}
                </td>
                <td className="p-2 flex gap-2">
                  <button
                    className="text-green-600"
                    onClick={() => handleEdit(p)}
                  >
                    <FaEdit />
                  </button>
                  <button
                    className="text-red-600"
                    onClick={() => handleDelete(p.id)}
                  >
                    <AiFillDelete />
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center p-4">
                  No payroll records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">
                {form.id ? "Edit Payroll" : "Add Payroll"}
              </h2>
              <button onClick={() => setShowModal(false)}>❌</button>
            </div>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Employee Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="border rounded p-2 w-full"
              />
              <input
                type="number"
                placeholder="Basic Salary"
                value={form.basic}
                onChange={(e) => setForm({ ...form, basic: e.target.value })}
                className="border rounded p-2 w-full"
              />
              <input
                type="number"
                placeholder="Allowance"
                value={form.allowance}
                onChange={(e) => setForm({ ...form, allowance: e.target.value })}
                className="border rounded p-2 w-full"
              />
              <input
                type="number"
                placeholder="Deduction"
                value={form.deduction}
                onChange={(e) => setForm({ ...form, deduction: e.target.value })}
                className="border rounded p-2 w-full"
              />
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button
                className="bg-gray-400 text-white px-4 py-2 rounded"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button
                className="bg-blue-700 text-white px-4 py-2 rounded"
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

export default Payroll;
