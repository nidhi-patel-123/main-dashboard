import React, { useState } from "react";

const EmployeeAdd = ({ employees, setEmployees, onClose }) => {
  const [form, setForm] = useState({
    name: "",
    role: "",
    department: "",
    mobile: "",
    email: "",
    joiningDate: "",
    gender: "",
    status: "",
    password: "",
    address: "",
  });

  // Handle change for inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    for (let key in form) {
      if (!form[key]) {
        alert(`${key} is required`);
        return;
      }
    }

    setEmployees([...employees, { id: employees.length + 1, ...form }]);

    // Reset form
    setForm({
      name: "",
      role: "",
      department: "",
      mobile: "",
      email: "",
      joiningDate: "",
      gender: "",
      status: "",
      password: "",
      address: "",
    });

    // 🔹 Form auto-close
    if (onClose) onClose();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow rounded-b-lg p-6 space-y-6"
    >
      <h2 className="text-lg font-semibold">New Entry</h2>

      <div className="grid grid-cols-2 gap-6">
        <div>
          <label className="block mb-1 font-medium">Name*</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter The Name..."
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Role*</label>
          <input
            type="text"
            name="role"
            value={form.role}
            onChange={handleChange}
            placeholder="Enter The Role..."
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Department*</label>
          <input
            type="text"
            name="department"
            value={form.department}
            onChange={handleChange}
            placeholder="Enter The Department..."
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Mobile*</label>
          <input
            type="text"
            name="mobile"
            value={form.mobile}
            onChange={handleChange}
            placeholder="Enter The Mobile..."
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Joining Date*</label>
          <input
            type="date"
            name="joiningDate"
            value={form.joiningDate}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Email*</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter The Email..."
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Gender*</label>
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 font-medium">Employee Status*</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          >
            <option value="">Select Employee Status</option>
            <option value="Active">Active</option>
            <option value="On Leave">On Leave</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 font-medium">Password*</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="********"
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Address*</label>
          <input
            type="text"
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Enter The Address..."
            className="w-full border p-2 rounded"
            required
          />
        </div>
      </div>

      <button
        type="submit"
        className="bg-blue-900 text-white px-6 py-2 rounded hover:bg-blue-800"
      >
        Submit
      </button>
    </form>
  );
};

export default EmployeeAdd;
