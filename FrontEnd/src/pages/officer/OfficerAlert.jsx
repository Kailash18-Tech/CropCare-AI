import React, { useState, useEffect } from "react";
import api from "../../api/axiosConfig";
import { useAuth } from "../../context/AuthContext";

import AdminNotificationForm from "../../components/admin/notifications/AdminNotificationForm";

import "../../styles/admin/AdminNotifications.css";

export default function AdminNotifications() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSentNotifications = async () => {
      try {
        setLoading(true);
        if (user?.id) {
          const res = await api.get(`/notifications/sent/${user.id}`);
          // Sort by createdAt descending
          const sorted = (res.data || []).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
          setNotifications(sorted);
        }
      } catch (err) {
        console.error("Error fetching sent notifications:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSentNotifications();
  }, [user?.id]);

  /* =====================================================
     SEND NOTIFICATION
     ===================================================== */

  const handleSendNotification = (newNotification) => {
    setNotifications((currentNotifications) => [
      newNotification,
      ...currentNotifications,
    ]);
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

            {notifications.length > 0 ? (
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
                      Sent {notification.date || new Date(notification.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })} at{" "}
                      {notification.time || new Date(notification.createdAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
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