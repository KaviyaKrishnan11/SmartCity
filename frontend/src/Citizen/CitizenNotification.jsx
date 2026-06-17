import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "./components/Sidebar";
import Swal from "sweetalert2";

export default function CitizenNotification() {
  const [notifications, setNotifications] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const notificationsPerPage = 5;

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    const email = localStorage.getItem("email");
    const res = await API.get(`/notifications/citizen/${email}`);
    setNotifications(res.data);
    setCurrentPage(1);
  };

  const refresh = async () => {
    const email = localStorage.getItem("email");
    const res = await API.get(`/notifications/citizen/${email}`);
    setNotifications(res.data);
    setCurrentPage(1);
  };
  const markActionTaken = (id) => {
  setNotifications((prev) =>
    prev.map((item) =>
      item.id === id
        ? { ...item, actionTaken: true }
        : item
    )
  );
};

  const complaints = notifications.filter(
    (n) => n.complaintId && !n.serviceId
  );

  const services = notifications.filter(
    (n) => n.serviceId
  );

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="flex-1 ml-64 p-8">
        <h1 className="text-3xl font-bold mb-6">
          Citizen Notifications
        </h1>

        <h2 className="text-blue-600 font-bold mb-3">
          Complaints
        </h2>

        {complaints.map((n) => (
          <div
            key={n.id}
            className="bg-white p-4 mb-3 rounded shadow"
          >
            <p className="mb-3">{n.message}</p>

            {!n.actionTaken && (
              <div className="flex gap-2">
                <button
                  className="bg-green-600 text-white px-3 py-1 rounded"
                 onClick={async () => {
  const { value: feedback } = await Swal.fire({
    title: "Approve Complaint",
    input: "textarea",
    inputLabel: "Enter feedback",
    inputPlaceholder: "Type your feedback here...",
    showCancelButton: true,
    confirmButtonText: "Approve",
  });

  if (feedback === undefined) return;

  await API.put(
    `/complaints/feedback/${n.complaintId}`,
    {
      citizenApproval: "APPROVED",
      citizenFeedback: feedback,
    }
  );

  await Swal.fire({
    icon: "success",
    title: "Approved",
    text: "Complaint approved successfully",
  });

markActionTaken(n.id);
}}
                >
                  Approve
                </button>

                <button
                  className="bg-red-600 text-white px-3 py-1 rounded"
                  onClick={async () => {
  const { value: feedback } = await Swal.fire({
    title: "Reject Complaint",
    input: "textarea",
    inputLabel: "Reason for rejection",
    inputPlaceholder: "Enter reason...",
    showCancelButton: true,
    confirmButtonText: "Reject",
  });

  if (feedback === undefined) return;

  await API.put(
    `/complaints/feedback/${n.complaintId}`,
    {
      citizenApproval: "REJECTED",
      citizenFeedback: feedback,
    }
  );

  await Swal.fire({
    icon: "success",
    title: "Rejected",
    text: "Complaint rejected successfully",
  });

markActionTaken(n.id);
}}
                >
                  Reject
                </button>
              </div>
            )}

            {n.actionTaken && (
              <p className="text-green-600 font-semibold">
                Feedback Submitted
              </p>
            )}
          </div>
        ))}

        <h2 className="text-green-600 font-bold mb-3 mt-6">
          Services
        </h2>

        {services.map((n) => (
          <div
            key={n.id}
            className="bg-white p-4 mb-3 rounded shadow"
          >
            <p className="mb-3">{n.message}</p>

            {!n.actionTaken && (
              <div className="flex gap-2">
                <button
                  className="bg-green-600 text-white px-3 py-1 rounded"
                  onClick={async () => {
  const { value: feedback } = await Swal.fire({
    title: "Approve Service",
    input: "textarea",
    inputLabel: "Enter feedback",
    inputPlaceholder: "Type your feedback here...",
    showCancelButton: true,
    confirmButtonText: "Approve",
  });

  if (feedback === undefined) return;

  await API.put(
    `/services/feedback/${n.serviceId}`,
    {
      status: "APPROVED",
      progressNote: feedback,
    }
  );

  await Swal.fire({
    icon: "success",
    title: "Approved",
    text: "Service approved successfully",
  });


markActionTaken(n.id);
}}
                >
                  Approve
                </button>

                <button
                  className="bg-red-600 text-white px-3 py-1 rounded"
                  onClick={async () => {
  const { value: feedback } = await Swal.fire({
    title: "Reject Service",
    input: "textarea",
    inputLabel: "Reason for rejection",
    inputPlaceholder: "Enter reason...",
    showCancelButton: true,
    confirmButtonText: "Reject",
  });

  if (feedback === undefined) return;

  await API.put(
    `/services/feedback/${n.serviceId}`,
    {
      status: "REJECTED",
      progressNote: feedback,
    }
  );

  await Swal.fire({
    icon: "success",
    title: "Rejected",
    text: "Service rejected successfully",
  });

  markActionTaken(n.id);
}}
                >
                  Reject
                </button>
              </div>
            )}

            {n.actionTaken && (
              <p className="text-green-600 font-semibold">
                Feedback Submitted
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}