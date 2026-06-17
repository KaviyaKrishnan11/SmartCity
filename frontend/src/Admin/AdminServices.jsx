import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminSidebar from "./components/AdminSidebar";
import API from "../services/api";
import Swal from "sweetalert2";

export default function AdminServices() {
   const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
 const [allStaff, setAllStaff] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  useEffect(() => {
  loadServices();
  loadAllStaff();
}, []);

 const loadServices = async () => {
  try {
    const res = await API.get("/services");

    const sortedServices = [...res.data].sort(
      (a, b) => Date.parse(b.date) - Date.parse(a.date)
    );

    setBookings(sortedServices);

    console.log(sortedServices);
  } catch (err) {
    console.log(err);
  }
};

 const loadAllStaff = async () => {
  try {
    const res = await API.get("/users");

    console.log("ALL USERS =", res.data);

    const municipalStaff = res.data.filter(
      (u) => u.role === "MUNICIPAL"
    );

    console.log("MUNICIPAL STAFF =", municipalStaff);

    setAllStaff(municipalStaff);
  } catch (err) {
    console.log(err);
  }
};

const assignService = async (id, staffName, staffEmail, category) => {
  try {
    await API.put(`/services/assign/${id}`, {
      assignedStaffName: staffName,
      assignedStaffEmail: staffEmail,
    });

    await Swal.fire({
      icon: "success",
      title: "Service Assigned",
      text: `Assigned to ${staffName}`,
      timer: 1500,
      showConfirmButton: false,
    });

    loadServices();
  } catch (err) {
    console.log("ERROR:", err.response?.data || err.message);

    Swal.fire({
      icon: "error",
      title: "Assignment Failed",
      text: "Unable to assign service",
      confirmButtonColor: "#dc2626",
    });
  }
};
const deleteService = async (id) => {
  const result = await Swal.fire({
    title: "Delete Service?",
    text: "This action cannot be undone!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#dc2626",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Yes, Delete",
  });

  if (!result.isConfirmed) return;

  try {
    await API.delete(`/services/${id}`);

    await Swal.fire({
      icon: "success",
      title: "Deleted",
      text: "Service deleted successfully",
      timer: 1500,
      showConfirmButton: false,
    });

    loadServices();
  } catch (err) {
    console.log(err.response || err);

    Swal.fire({
      icon: "error",
      title: "Delete Failed",
      text: "Unable to delete service",
      confirmButtonColor: "#dc2626",
    });
  }
};
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentBookings = bookings.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  
  const totalPages = Math.max(
    5,
    Math.ceil(bookings.length / itemsPerPage)
  );
const getStaffByCategory = (category) => {
  let department = "";

  switch (category) {
    case "Plumbing":
      department = "Water";
      break;

    case "Electrical":
    case "AC Service":
    case "Appliance Repair":
      department = "Electrical";
      break;

    case "Cleaning":
    case "Gardening":
    case "Pest Control":
      department = "Sanitation";
      break;

    default:
      department = category;
  }

  return allStaff
    .filter((u) => u.department === department)
    .sort((a, b) => (a.activeTasks || 0) - (b.activeTasks || 0));
};
  return (
    <div className="flex flex-col md:flex-row bg-gray-100 min-h-screen">

    
      <div className="w-full md:w-64 md:fixed md:left-0 md:top-0 md:h-screen bg-white shadow-lg z-50">
        <AdminSidebar />
      </div>

      <div className="flex-1 md:ml-64 p-4 md:p-8 overflow-x-hidden">

        <div className="mb-8">
         <h1 className="text-2xl md:text-4xl font-bold text-gray-800">
            Service Management
          </h1>
          <p className="text-gray-500 mt-2">
            Assign municipal staff to citizen services
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          <div className="overflow-x-auto w-full">
          <table className="min-w-[1100px] w-full">

              <thead className="bg-gradient-to-r from-green-600 to-emerald-600 text-white">
                <tr>
                  <th className="p-3 md:p-4 text-left whitespace-nowrap">Service</th>
                  <th className="p-3 md:p-4 text-left whitespace-nowrap">Citizen Details</th>
                  <th className="p-3 md:p-4 text-left whitespace-nowrap">Address & Map</th>
                  <th className="p-3 md:p-4 text-left whitespace-nowrap">Status</th>
                 <th className="p-3 md:p-4 text-left whitespace-nowrap">Assigned Staff</th>
                 <th className="p-3 md:p-4 text-center whitespace-nowrap">Assign Service</th>
                  <th className="p-3 md:p-4 text-center whitespace-nowrap">View</th>
                </tr>
              </thead>

              <tbody>
                {currentBookings.map((b) => (
                  <tr key={b.id} className="border-b hover:bg-gray-50">

                    <td className="p-3 md:p-4">
                      <div className="font-semibold">{b.service}</div>
                      <div className="text-sm text-gray-500">
                        Date: {b.date}
                      </div>
                    </td>

                   <td className="p-3 md:p-4">
                      <div>{b.citizenName}</div>
                      <div className="text-sm text-gray-500">{b.citizen}</div>
                    </td>

                    <td className="p-3 md:p-4">
                      <div>{b.address}</div>

                      {b.mapLocation && (
                        <a
                          href={b.mapLocation}
                          target="_blank"
                          rel="noreferrer"
                          className="text-green-600 underline text-sm"
                        >
                          Open Map
                        </a>
                      )}
                    </td>

                    <td className="p-3 md:p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
                          b.status === "Resolved"
                            ? "bg-green-100 text-green-700"
                            : b.status === "In Progress"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>

                    <td className="p-3 md:p-4">
                      {b.assignedStaffName || (
                        <span className="text-gray-400">Not Assigned</span>
                      )}
                    </td>

                    <td className="p-3 md:p-4 text-center">
             <select
 disabled={b.reassigned}
  defaultValue=""
  onChange={(e) => {
    const selected = getStaffByCategory(b.category).find(
      (s) => String(s.id) === e.target.value
    );

    if (selected) {
      assignService(
        b.id,
        selected.name,
        selected.email,
        b.category
      );
    }
  }}
  className={`border px-3 py-2 rounded ${
    !!b.assignedStaffName && b.status !== "REJECTED"
      ? "bg-gray-200 cursor-not-allowed text-gray-500"
      : ""
  }`}
>
  <option value="">
    {b.status === "REJECTED"
      ? "Reassign Staff"
      : b.assignedStaffName
      ? "Already Assigned"
      : "Select Staff"}
  </option>

  {getStaffByCategory(b.category).map((staff) => (
    <option key={staff.id} value={staff.id}>
      {staff.name} - {staff.activeTasks || 0}
    </option>
  ))}
</select>
                    </td>
                 <td className="p-3 md:p-4 text-center">
  <button
    onClick={() => navigate(`/admin/service/${b.id}`)}
   className="bg-green-600 text-white px-3 md:px-4 py-2 rounded text-sm"
  >
    View
  </button>
</td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>

         
         <div className="flex flex-col md:flex-row gap-4 md:gap-0 justify-between items-center p-5 border-t bg-gray-50">

            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
            >
              Prev
            </button>

            <div className="text-gray-700 font-medium">
              Page <span className="font-bold">{currentPage}</span> of{" "}
              <span className="font-bold">{totalPages}</span>
            </div>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="px-4 py-2 bg-green-600 text-white rounded disabled:opacity-50"
            >
              Next
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}
