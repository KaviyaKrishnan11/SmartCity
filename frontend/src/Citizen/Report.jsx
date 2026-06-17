import React, { useState, useEffect } from "react";
import API from "../services/api";
import {
  useNavigate,
  useLocation
} from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Swal from "sweetalert2";

export default function Report() {
  const location = useLocation();
const editComplaint = location.state?.complaint;
  const navigate = useNavigate();

 const [form, setForm] = useState(
  editComplaint
    ? {
        citizenName: editComplaint.citizenName || "",
        category: editComplaint.category || "",
        title: editComplaint.title || "",
        description: editComplaint.description || "",
        address: editComplaint.address || "",
        mapLink: editComplaint.mapLink || "",
        latitude: editComplaint.latitude || "",
        longitude: editComplaint.longitude || "",
        image: editComplaint.image || "",
        priority: editComplaint.priority || "Low",
      }
   : {
    citizenName: localStorage.getItem("citizenName") || "",
    category: "",
    title: "",
    description: "",
    address: "",
    mapLink: "",
    latitude: "",
    longitude: "",
    image: "",
    priority: "Low",
  }
);
useEffect(() => {
  loadCitizenName();
}, []);

const loadCitizenName = async () => {
  try {
    const email = localStorage.getItem("email");

    const res = await API.get(`/users/email/${email}`);

    setForm((prev) => ({
      ...prev,
      citizenName: res.data.name
    }));
  } catch (err) {
    console.log(err);
  }
};
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Geolocation is not supported by your browser",
});
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        setForm((prev) => ({
          ...prev,
          latitude: lat,
          longitude: lng,
          mapLink: `https://www.google.com/maps?q=${lat},${lng}`
        }));

       Swal.fire({
  icon: "success",
  title: "Success",
  text: "Location captured successfully",
  timer: 1500,
  showConfirmButton: false,
});
      },
      (error) => {
        console.log(error);
        Swal.fire({
  icon: "error",
  title: "Error",
  text: "Unable to fetch location",
});
      }
    );
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {

    if (editComplaint) {

      await API.put(
        `/complaints/edit/${editComplaint.id}`,
        form
      );

      Swal.fire({
  icon: "success",
  title: "Updated",
  text: "Complaint Updated Successfully",
  timer: 1500,
  showConfirmButton: false,
});

    } else {

      await API.post("/complaints", {
        ...form,
        citizen: localStorage.getItem("email"),
      });

    Swal.fire({
  icon: "success",
  title: "Submitted",
  text: "Complaint Submitted Successfully",
  timer: 1500,
  showConfirmButton: false,
});
    }

    navigate("/complaint-history");

  } catch (err) {
    console.log(err);
    Swal.fire({
  icon: "error",
  title: "Failed",
  text: "Operation Failed",
});
  }
};

  return (
    <div className="bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="ml-64 p-6">
        <h2 className="text-2xl font-bold mb-6">
          Report Complaint
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

         <input
  placeholder="Citizen Name"
  value={form.citizenName}
  readOnly
  className="border p-3 w-full rounded bg-gray-100"
/>

          <select
            value={form.category}
            className="border p-3 w-full rounded"
            onChange={(e) =>
              setForm({
                ...form,
                category: e.target.value
              })
            }
          >
            <option value="">Select Complaint Category</option>
            <option value="Water Issue">Water Issue</option>
            <option value="Road Issue">Road Issue</option>
            <option value="Electricity Issue">Electricity Issue</option>
            <option value="Garbage Issue">Garbage Issue</option>
            <option value="Drainage Issue">Drainage Issue</option>
            <option value="Traffic Issue">Traffic Issue</option>
            <option value="Public Property Damage">
              Public Property Damage
            </option>
            <option value="Stray Animal Issue">
              Stray Animal Issue
            </option>
            <option value="Other">Other</option>
          </select>

          <input
            placeholder="Complaint Title"
            value={form.title}
            className="border p-3 w-full rounded"
            onChange={(e) =>
              setForm({
                ...form,
                title: e.target.value
              })
            }
          />
          <textarea
  placeholder="Complaint Description"
  value={form.description}
  rows="4"
  className="border p-3 w-full rounded"
  onChange={(e) =>
    setForm({
      ...form,
      description: e.target.value
    })
  }
/>

          <textarea
            placeholder="Address"
            value={form.address}
            rows="4"
            className="border p-3 w-full rounded"
            onChange={(e) =>
              setForm({
                ...form,
                address: e.target.value
              })
            }
          />
        <input
  type="file"
  accept="image/*"
  className="border p-3 w-full rounded"
  onChange={(e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        setForm({
          ...form,
          image: reader.result
        });
      };

      reader.readAsDataURL(file);
    }
  }}
/>
{form.image && (
  <img
    src={form.image}
    alt="Preview"
    className="w-64 h-48 object-cover rounded border"
  />
)}
          <input
            placeholder="Google Maps Link"
            value={form.mapLink}
            className="border p-3 w-full rounded"
            onChange={(e) =>
              setForm({
                ...form,
                mapLink: e.target.value
              })
            }
          />

          <button
            type="button"
            onClick={getCurrentLocation}
            className="bg-green-600 text-white px-6 py-3 rounded"
          >
            Get Current Location
          </button>

         

          <select
            value={form.priority}
            className="border p-3 w-full rounded"
            onChange={(e) =>
              setForm({
                ...form,
                priority: e.target.value
              })
            }
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded"
          >
           {editComplaint
 ? "Update Complaint"
 : "Submit Complaint"}
          </button>

        </form>
      </div>
    </div>
  );
}