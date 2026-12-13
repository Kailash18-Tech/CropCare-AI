import React, { useState, useEffect } from "react";
import "../../styles/officer/OfficerNotifications.css";

import { useAuth } from "../../context/AuthContext";
import api from "../../api/axiosConfig";
import Loader from "../../components/common/Loader";

const notificationConfig = {
  farmer: {
    icon: "👨‍🌾",
    label: "Farmer Approval",
  },

  disease: {
    icon: "🦠",
    label: "Disease Alert",
  },

  mandi: {
    icon: "📈",
    label: "Mandi Price Alert",
  },

  seed: {
    icon: "🧪",
    label: "Seed Lab Alert",
  },

  soil: {
    icon: "🌱",
    label: "Soil Information",
  },

  scheme: {
    icon: "🏛️",
    label: "Government Scheme",
  },

  system: {
    icon: "📢",
    label: "System Alert",
  },
};

function OfficerNotifications() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const fetchNotifications = async () => {
      if (!user?.id) return;

      setLoading(true);
      setError(null);
      try {
        const response = await api.get(`/notifications/officer/${user.id}`);

        const mapped = response.data.map(n => {
           const dateObj = new Date(n.createdAt);
           const timeStr = dateObj.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
                         + ", " + dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute:'2-digit' });

           const validTypes = Object.keys(notificationConfig);
           const nType = (n.type && validTypes.includes(n.type.toLowerCase())) ? n.type.toLowerCase() : "system";

           return {
              id: n.id,
              type: nType,
              title: n.title,
              message: n.message,
              time: timeStr,
              unread: true
           };
        });

        setNotifications(mapped);
      } catch (err) {
        console.error("Failed to fetch notifications:", err);
        setError("Failed to load notifications.");
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, [user?.id]);

  const unreadCount = notifications.filter(
    (notification) => notification.unread
  ).length;

  const filteredNotifications = notifications.filter(
    (notification) => {
      if (filter === "unread") {
        return notification.unread;
      }

      if (filter === "read") {
        return !notification.unread;
      }

      return true;
    }
  );

  /* =========================================================
     MARK ONE AS READ
     ========================================================= */

  const markAsRead = (id) => {
    setNotifications((currentNotifications) =>
      currentNotifications.map((notification) =>
        notification.id === id
          ? {
              ...notification,
              unread: false,
            }
          : notification
      )
    );
  };

  /* =========================================================
     MARK ALL AS READ
     ========================================================= */

  const markAllAsRead = () => {
    setNotifications((currentNotifications) =>
      currentNotifications.map((notification) => ({
        ...notification,
        unread: false,
      }))
    );
  };

  /* =========================================================
     CLEAR ONE
     ========================================================= */

  const clearNotification = (id) => {
    setNotifications((currentNotifications) =>
      currentNotifications.filter(
        (notification) => notification.id !== id
      )
    );
  };

  /* =========================================================
     CLEAR ALL
     ========================================================= */

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  return (
    <div className="officer-notifications-page">

      {/* =====================================================
          PAGE HEADER
          ===================================================== */}

      <div className="officer-notifications-header">

        <div className="officer-notifications-header-content">

          <div className="officer-notifications-title-row">

            <div className="officer-notifications-title-icon">
              🔔
            </div>

            <div>
              <p className="officer-notifications-label">
                Officer Dashboard
              </p>

              <h1>
                Notifications
              </h1>

              <p className="officer-notifications-description">
                Stay updated with important alerts and activities
                across the district.
              </p>
            </div>

          </div>

          {unreadCount > 0 && (
            <div className="officer-notifications-unread-count">
              {unreadCount} unread
            </div>
          )}

        </div>

      </div>


      {/* =====================================================
          CONTROLS
          ===================================================== */}

      <div className="officer-notifications-controls">

        <div className="officer-notification-filters">

          <button
            type="button"
            className={`officer-notification-filter ${
              filter === "all" ? "active" : ""
            }`}
            onClick={() => setFilter("all")}
          >
            All
            <span>{notifications.length}</span>
          </button>

          <button
            type="button"
            className={`officer-notification-filter ${
              filter === "unread" ? "active" : ""
            }`}
            onClick={() => setFilter("unread")}
          >
            Unread
            <span>{unreadCount}</span>
          </button>

          <button
            type="button"
            className={`officer-notification-filter ${
              filter === "read" ? "active" : ""
            }`}
            onClick={() => setFilter("read")}
          >
            Read
            <span>
              {notifications.length - unreadCount}
            </span>
          </button>

        </div>


        <div className="officer-notification-actions">

          {unreadCount > 0 && (
            <button
              type="button"
              className="officer-mark-all-button"
              onClick={markAllAsRead}
            >
              Mark all as read
            </button>
          )}

          {notifications.length > 0 && (
            <button
              type="button"
              className="officer-clear-all-button"
              onClick={clearAllNotifications}
            >
              Clear all
            </button>
          )}

        </div>

      </div>


      {/* =====================================================
          NOTIFICATION LIST
          ===================================================== */}

      <div className="officer-notifications-list">

        {loading ? (
            <div style={{ padding: '2rem', textAlign: 'center' }}><Loader /></div>
        ) : error ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>{error}</div>
        ) : filteredNotifications.length > 0 ? (

          filteredNotifications.map((notification) => {

            const config =
              notificationConfig[notification.type];

            return (
              <div
                key={notification.id}
                className={`officer-notification-item ${
                  notification.unread ? "unread" : ""
                }`}
              >

                {/* ICON */}

                <div
                  className={`officer-notification-icon officer-notification-${notification.type}`}
                >
                  {config.icon}
                </div>


                {/* CONTENT */}

                <div className="officer-notification-content">

                  <div className="officer-notification-top">

                    <div>

                      <span className="officer-notification-category">
                        {config.label}
                      </span>

                      <h2>
                        {notification.title}
                      </h2>

                    </div>

                    {notification.unread && (
                      <span className="officer-notification-unread-dot" />
                    )}

                  </div>


                  <p>
                    {notification.message}
                  </p>


                  {/* FOOTER */}

                  <div className="officer-notification-footer">

                    <span className="officer-notification-time">
                      {notification.time}
                    </span>


                    <div className="officer-notification-card-actions">

                      <button
                        type="button"
                        className="officer-mark-read-button"
                        onClick={() =>
                          markAsRead(notification.id)
                        }
                        disabled={!notification.unread}
                      >
                        {notification.unread
                          ? "Mark as read"
                          : "Read"}
                      </button>


                      <button
                        type="button"
                        className="officer-clear-notification-button"
                        onClick={() =>
                          clearNotification(
                            notification.id
                          )
                        }
                      >
                        Clear
                      </button>

                    </div>

                  </div>

                </div>

              </div>
            );
          })

        ) : (

          <div className="officer-notifications-empty">

            <div className="officer-notifications-empty-icon">
              🔔
            </div>

            <h2>
              No notifications
            </h2>

            <p>
              {filter === "unread"
                ? "You have no unread notifications."
                : filter === "read"
                ? "You have no read notifications."
                : "You're all caught up. New notifications will appear here."}
            </p>

          </div>

        )}

      </div>

    </div>
  );
}

export default OfficerNotifications;