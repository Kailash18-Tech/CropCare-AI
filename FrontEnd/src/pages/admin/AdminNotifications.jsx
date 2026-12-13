import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import api from "../../api/axiosConfig";
import Loader from "../../components/common/Loader";

import AdminNotificationForm from "../../components/admin/notifications/AdminNotificationForm";

import "../../styles/admin/AdminNotifications.css";

export default function AdminNotifications() {
  const { user } = useAuth();

  /* =====================================================
     NOTIFICATION DATA
     ===================================================== */

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user?.id) {
      fetchNotifications();
    }
  }, [user?.id]);

  const fetchNotifications = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get(`/notifications/sent/${user.id}`);

      const mapped = response.data.map(notification => {
        const dateObj = new Date(notification.sentAt);
        return {
          id: notification.id,
          type: notification.type || "General",
          message: notification.message || "",
          date: dateObj.toLocaleDateString(),
          time: dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
      });
      // Sort to show newest first
      mapped.sort((a, b) => b.id - a.id);

      setNotifications(mapped);
    } catch (err) {
      console.error("Failed to fetch notifications", err);
      setError("Failed to load announcements history.");
    } finally {
      setLoading(false);
    }
  };

  /* =====================================================
     SEND NOTIFICATION
     ===================================================== */

  const handleSendNotification = (newNotification) => {
    // re-fetch to ensure exact server timestamp and ID are used
    fetchNotifications();
  };

  /* =====================================================
     PAGE
     ===================================================== */

  return (
    <div className="admin-notifications-page">

      {/* =================================================
          PAGE HEADER
          ================================================= */}

      <div className="admin-notifications-page-header">

        <div>
          <h1>
            Send Announcement
          </h1>

          <p>
            Send notifications and announcements to
            CropCare AI users.
          </p>
        </div>

      </div>

      {/* =================================================
          CONTENT
          ================================================= */}

      <div className="admin-notifications-content">

        {/* =================================================
            SEND FORM
            ================================================= */}

        <AdminNotificationForm
          onSend={handleSendNotification}
        />

        {/* =================================================
            RECENT ANNOUNCEMENTS
            ================================================= */}

        <div className="admin-recent-notifications-card">

          <div className="admin-recent-notifications-header">

            <div>
              <h2>
                Recent Announcements
              </h2>

              <p>
                Recently sent platform-wide notifications.
              </p>
            </div>

          </div>

          <div className="admin-recent-notifications-list">

            {loading ? (
              <div style={{ textAlign: "center", padding: "20px" }}><Loader /></div>
            ) : error ? (
              <div style={{ color: "red", padding: "20px", textAlign: "center" }}>{error}</div>
            ) : notifications.length > 0 ? (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  className="admin-notification-card"
                >

                  {/* Icon */}

                  <div className="admin-notification-icon">
                    {notification.type === "Weather Alert" && "🌦️"}

                    {notification.type === "Emergency Notification" &&
                      "🚨"}

                    {notification.type === "General" && "📢"}
                  </div>

                  {/* Details */}

                  <div className="admin-notification-details">

                    <div className="admin-notification-card-top">

                      <h3>
                        {notification.type}
                      </h3>

                      <span className="admin-notification-type">
                        {notification.type}
                      </span>

                    </div>

                    <p>
                      {notification.message}
                    </p>

                    <span className="admin-notification-time">
                      Sent {notification.date} at{" "}
                      {notification.time}
                    </span>

                  </div>

                </div>
              ))
            ) : (
              <div className="admin-notifications-empty">
                No announcements sent yet.
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}