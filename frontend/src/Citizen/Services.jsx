import React, { useState } from "react";
import API from "../services/api";
import {
  useNavigate,
  useLocation
} from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Swal from "sweetalert2";

export default function Services() {

  const navigate = useNavigate();
  const location = useLocation();
const editService = location.state?.serviceData;
const [form, setForm] = useState(
  editService
    ? {
        citizenName: editService.citizenName || "",
        category: editService.category || "",
        service: editService.service || "",
        address: editService.address || "",
        mapLink: editService.mapLink || "",
        location: editService.location || "",
        date: editService.date || "",
        citizenImage: editService.citizenImage || ""
      }
    : {
        citizenName: "",
        category: "",
        service: "",
        address: "",
        mapLink: "",
        location: "",
        date: "",
        citizenImage: ""
      }
);
const getCurrentLocation = () => {
  if (!navigator.geolocation) {
    Swal.fire({
      icon: "error",
      title: "Error",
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
        title: "Location Error",
        text: "Unable to fetch location",
      });
    }
  );
};

 const handleBooking = async () => {
  try {
    if (editService) {
      await API.put(
        `/services/edit/${editService.id}`,
        form
      );

      await Swal.fire({
        icon: "success",
        title: "Updated",
        text: "Service Updated Successfully",
      });

    } else {
      await API.post("/services", {
        ...form,
        citizen: localStorage.getItem("email")
      });

      await Swal.fire({
        icon: "success",
        title: "Booked",
        text: "Service Booked Successfully",
      });
    }

    navigate("/booking-history");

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
          Book Service
        </h2>

        <input
          placeholder="Citizen Name"
          value={form.citizenName}
          className="border p-3 w-full mb-3 rounded"
          onChange={(e) =>
            setForm({
              ...form,
              citizenName: e.target.value
            })
          }
        />

       
        <select
          value={form.category}
          className="border p-3 w-full mb-3 rounded"
          onChange={(e) =>
            setForm({
              ...form,
              category: e.target.value
            })
          }
        >
          <option value="">
            Select Service Category
          </option>

          <option value="Plumbing">
            Plumbing
          </option>

          <option value="Electrical">
            Electrical
          </option>

          <option value="Carpentry">
            Carpentry
          </option>

          <option value="Painting">
            Painting
          </option>

          <option value="Cleaning">
            Sanitation
          </option>

          <option value="Appliance Repair">
            Appliance Repair
          </option>

          <option value="AC Service">
            AC Service
          </option>

          <option value="Pest Control">
            Pest Control
          </option>

          <option value="Gardening">
            Gardening
          </option>

          <option value="Other">
            Other
          </option>
        </select>

        <input
          type="text"
          placeholder="Describe Required Service"
          value={form.service}
          className="border p-3 w-full mb-3 rounded"
          onChange={(e) =>
            setForm({
              ...form,
              service: e.target.value
            })
          }
        />

        <textarea
          placeholder="Address"
          value={form.address}
          className="border p-3 w-full mb-3 rounded"
          rows="4"
          onChange={(e) =>
            setForm({
              ...form,
              address: e.target.value
            })
          }
        />

        <input
          placeholder="Google Maps Link"
          value={form.mapLink}
          className="border p-3 w-full mb-3 rounded"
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
  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded mb-3"
>
  Get Current Location
</button>

        <input
          placeholder="Location"
          value={form.location}
          className="border p-3 w-full mb-3 rounded"
          onChange={(e) =>
            setForm({
              ...form,
              location: e.target.value
            })
          }
        />

        <input
          type="datetime-local"
          value={form.date}
          className="border p-3 w-full mb-4 rounded"
          onChange={(e) =>
            setForm({
              ...form,
              date: e.target.value
            })
          }
        />
        <div className="mb-4">
  <label className="block mb-2 font-medium">
    Upload Image
  </label>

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
          citizenImage: reader.result
        });
      };

      reader.readAsDataURL(file);
    }
  }}
/>
{form.citizenImage && (
  <img
    src={form.citizenImage}
    alt="Preview"
    className="w-64 h-48 object-cover rounded border mt-3"
  />
)}
</div>

        <button
          onClick={handleBooking}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded shadow-md"
        >
         {editService
  ? "Update Service"
  : "Book Service"}
        </button>

      </div>

    </div>
  );
}