import React, { useState, useEffect } from "react";
import "../../styles/farmer/Notifications.css";
import axiosInstance from "../../api/axiosConfig";
import Loader from "../../components/common/Loader";

const notificationConfig = {
  weather: {
    icon: "🌦️",
    label: "Weather Alerts",
  },
  disease: {
    icon: "🦠",
    label: "Disease Alerts",
  },
  mandi: {
    icon: "📈",
    label: "Mandi Price Alerts",
  },
  scheme: {
    icon: "🏛️",
    label: "Government Scheme Alerts",
  },
  general: {
    icon: "🔔",
    label: "General Updates",
  }
};

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const fetchNotifications = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axiosInstance.get("/notifications/farmer");

        // Load read status or deleted status from local storage if needed.
        // For simplicity, assume all are unread initially.
        const mapped = response.data.map(n => {
           const dateObj = new Date(n.createdAt);
           const timeStr = dateObj.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
                         + ", " + dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute:'2-digit' });

           // Ensure valid type or default to 'general'
           const validTypes = Object.keys(notificationConfig);
           const nType = (n.type && validTypes.includes(n.type.toLowerCase())) ? n.type.toLowerCase() : "general";

           return {
              id: n.id,
              type: nType,
              title: n.title,
              message: n.message,
              time: timeStr,
              unread: true // Local state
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
  }, []);

  const unreadCount = notifications.filter((notification) => notification.unread).length;

  const filteredNotifications = notifications.filter((notification) => {
    if (filter === "unread") return notification.unread;
    if (filter === "read") return !notification.unread;
    return true;
  });

  const markAsRead = (id) => {
    setNotifications((currentNotifications) =>
      currentNotifications.map((notification) =>
        notification.id === id ? { ...notification, unread: false } : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((currentNotifications) =>
      currentNotifications.map((notification) => ({ ...notification, unread: false }))
    );
  };

  const clearNotification = (id) => {
    setNotifications((currentNotifications) =>
      currentNotifications.filter((notification) => notification.id !== id)
    );
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  return (
    <div className="notifications-page">
      <div className="notifications-header">
        <div className="notifications-header-content">
          <div className="notifications-title-row">
            <div className="notifications-title-icon">🔔</div>
            <div>
              <h1>Notifications</h1>
              <p>Stay updated with important information for your farm.</p>
            </div>
          </div>
          {unreadCount > 0 && (
            <div className="notifications-unread-count">
              {unreadCount} unread
            </div>
          )}
        </div>
      </div>

      <div className="notifications-controls">
        <div className="notification-filters">
          <button type="button" className={`notification-filter ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")}>
            All <span>{notifications.length}</span>
          </button>
          <button type="button" className={`notification-filter ${filter === "unread" ? "active" : ""}`} onClick={() => setFilter("unread")}>
            Unread <span>{unreadCount}</span>
          </button>
          <button type="button" className={`notification-filter ${filter === "read" ? "active" : ""}`} onClick={() => setFilter("read")}>
            Read <span>{notifications.length - unreadCount}</span>
          </button>
        </div>
        <div className="notification-actions">
          {unreadCount > 0 && (
            <button type="button" className="mark-all-button" onClick={markAllAsRead}>
              Mark all as read
            </button>
          )}
          {notifications.length > 0 && (
            <button type="button" className="clear-all-button" onClick={clearAllNotifications}>
              Clear all
            </button>
          )}
        </div>
      </div>

      <div className="notifications-list">
        {loading ? (
            <div style={{ padding: '2rem', textAlign: 'center' }}><Loader /></div>
        ) : error ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>{error}</div>
        ) : filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => {
            const config = notificationConfig[notification.type] || notificationConfig.general;
            return (
              <div key={notification.id} className={`notification-card ${notification.unread ? "unread" : ""}`}>
                <div className={`notification-icon notification-${notification.type}`}>
                  {config.icon}
                </div>
                <div className="notification-content">
                  <div className="notification-card-top">
                    <div>
                      <span className="notification-category">{config.label}</span>
                      <h2>{notification.title}</h2>
                    </div>
                    {notification.unread && <span className="unread-dot"></span>}
                  </div>
                  <p>{notification.message}</p>
                  <div className="notification-footer">
                    <span className="notification-time">{notification.time}</span>
                    <div className="notification-card-actions">
                      <button type="button" className="mark-read-button" onClick={() => markAsRead(notification.id)} disabled={!notification.unread}>
                        {notification.unread ? "Mark as read" : "Read"}
                      </button>
                      <button type="button" className="clear-notification-button" onClick={() => clearNotification(notification.id)}>
                        Clear
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="notifications-empty">
            <div className="notifications-empty-icon">🔔</div>
            <h2>No notifications</h2>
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

export default Notifications;