import React, { useState } from "react";
import API from "../services/api";
import Swal from "sweetalert2";

export default function NewUser({ onClose }) {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    department: "",
    password: "",
  });

  const generatePassword = () => {
    const pass = Math.random().toString(36).slice(-8);

    setForm((prev) => ({
      ...prev,
      password: pass,
    }));
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await API.post("/users/create", {
        name: form.name,
        email: form.email,
        phone: form.phone,
        role: form.role,
        department:
          form.role === "MUNICIPAL"
            ? form.department
            : null,
        password: form.password,
        status: "Active",
        activeTasks: 0,
      });

      await Swal.fire({
        icon: "success",
        title: "User Created",
        text: "User created successfully and email sent!",
        confirmButtonColor: "#2563eb",
      });

      if (onClose) {
        onClose();
      }
    } catch (err) {
      console.log(err.response?.data || err.message);

      Swal.fire({
        icon: "error",
        title: "Creation Failed",
        text:
          err.response?.data ||
          "Failed to create user",
        confirmButtonColor: "#dc2626",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4 text-gray-800">
  Create New User
</h2>

     <div className="bg-white p-4 rounded-xl">
        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="border p-3 w-full mb-4 rounded-lg"
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="border p-3 w-full mb-4 rounded-lg"
            required
          />

          <input
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
            className="border p-3 w-full mb-4 rounded-lg"
          />

          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="border p-3 w-full mb-4 rounded-lg"
            required
          >
            <option value="">
              Select Role
            </option>

            <option value="MUNICIPAL">
              Municipal Staff
            </option>
          </select>

          {form.role === "MUNICIPAL" && (
            <select
              name="department"
              value={form.department}
              onChange={handleChange}
              className="border p-3 w-full mb-4 rounded-lg"
              required
            >
              <option value="">
                Select Department
              </option>

              <option value="Water">
                Water
              </option>

              <option value="Electrical">
                Electrical
              </option>

              <option value="Road">
                Road
              </option>

              <option value="Drainage">
                Drainage
              </option>

              <option value="Sanitation">
                Sanitation
              </option>
            </select>
          )}

          <button
            type="button"
            onClick={generatePassword}
            className="mb-4 bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg"
          >
            Generate Password
          </button>

          <input
            name="password"
            value={form.password}
            readOnly
            placeholder="Generated Password"
            className="border p-3 w-full mb-6 rounded-lg bg-gray-50"
            required
          />

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="border border-gray-300 px-5 py-2 rounded-lg hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
            >
              {loading
                ? "Creating..."
                : "Create User"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}