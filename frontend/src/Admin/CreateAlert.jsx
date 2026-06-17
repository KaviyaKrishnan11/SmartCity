import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import AdminSidebar from "./components/AdminSidebar";
import Swal from "sweetalert2";

export default function CreateAlert() {
  const navigate = useNavigate();

const [form, setForm] = useState({
  title: "",
  message: "",
  category: "WATER",
  priority: "Low",
  location: "Coimbatore",
  createdBy: "admin",
});

const [imageFile, setImageFile] = useState(null);
const [preview, setPreview] = useState("");

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

 const publishAlert = async () => {
 if (!form.title || !form.message) {
 Swal.fire({
  icon: "error",
  title: "Validation Error",
  text: "Title and Message are required!",
});
  return;
}

  try {
    setLoading(true);

    const formData = new FormData();

    formData.append("title", form.title);
    formData.append("message", form.message);
    formData.append("category", form.category);
    formData.append("priority", form.priority);
    formData.append("location", form.location);
    formData.append("createdBy", form.createdBy);

    if (imageFile) {
      formData.append("image", imageFile);
    }

    await API.post("/api/alerts/create", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

  Swal.fire({
  icon: "success",
  title: "Success",
  text: "Alert published successfully!",
  timer: 1500,
  showConfirmButton: false,
}).then(() => {
  navigate("/alerts");
});
    navigate("/alerts");

  } catch (error) {
    console.log(error);
   Swal.fire({
  icon: "error",
  title: "Failed",
  text: "Failed to publish alert",
});
  } finally {
    setLoading(false);
  }
};
  return (
    
    <div className="flex min-h-screen bg-gray-100">

      <AdminSidebar />

      
      <div className="flex-1 flex items-center justify-center p-6">

        <div className="bg-white w-full max-w-xl p-8 rounded-2xl shadow-xl">

          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            Create Emergency Alert
          </h2>

          <input
            name="title"
            placeholder="Alert Title"
            value={form.title}
            onChange={handleChange}
            className="w-full p-3 mb-3 border rounded-lg"
          />

          <textarea
            name="message"
            placeholder="Alert Message"
            value={form.message}
            onChange={handleChange}
            className="w-full p-3 mb-3 border rounded-lg"
          />

        <input
  type="file"
  accept="image/*"
  onChange={(e) => {
    const file = e.target.files[0];
    setImageFile(file);

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  }}
  className="w-full p-3 mb-3 border rounded-lg"
/>

{preview && (
  <img
    src={preview}
    alt="preview"
    className="w-full h-48 object-cover rounded-lg mb-3"
  />
)}
          <div className="grid grid-cols-2 gap-3 mb-4">

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="p-3 border rounded-lg"
            >
              <option value="WATER">WATER</option>
              <option value="WEATHER">WEATHER</option>
              <option value="POWER">POWER</option>
              <option value="TRAFFIC">TRAFFIC</option>
              <option value="HEALTH">HEALTH</option>
            </select>

            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
              className="p-3 border rounded-lg"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>

          </div>

          <button
            onClick={publishAlert}
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg"
          >
            {loading ? "Publishing..." : "Publish Alert"}
          </button>

        </div>
        
      </div>
    </div>
    
  );
}