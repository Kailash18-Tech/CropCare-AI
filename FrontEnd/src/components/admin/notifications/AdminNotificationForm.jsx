import React, { useState } from "react";
import api from "../../../api/axiosConfig";
import { useAuth } from "../../../context/AuthContext";

export default function AdminNotificationForm({ onSend }) {
  const { user } = useAuth();
  const [type, setType] = useState("General");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!message.trim()) {
      alert("Please enter a notification message.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const payload = {
        senderId: String(user.id),
        senderRole: user.role,
        title: "Platform Announcement",
        message: message.trim(),
        type: type,
      };

      const response = await api.post('/notifications/send-all', payload);

      if (onSend) {
        onSend(response.data);
      }

      setMessage("");
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error("Failed to send notification:", err);
      setError("Failed to send notification. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-notification-form-card">
      {success && <div className="admin-notification-success">Announcement sent successfully!</div>}
      {error && <div className="admin-notification-error">{error}</div>}

      {/* Header */}

      <div className="admin-notification-form-header">
        <h2>
          Send Platform-Wide Announcement
        </h2>

        <p>
          Send an announcement to all CropCare AI users.
        </p>
      </div>

      {/* Form */}

      <form
        className="admin-notification-form"
        onSubmit={handleSubmit}
      >

        {/* Notification Type */}

        <div className="admin-notification-form-group">

          <label htmlFor="notification-type">
            Notification Type
          </label>

          <select
            id="notification-type"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="Weather Alert">
              Weather Alert
            </option>

            <option value="Emergency Notification">
              Emergency Notification
            </option>

            <option value="General">
              General
            </option>
          </select>

        </div>

        {/* Message */}

        <div className="admin-notification-form-group">

          <label htmlFor="notification-message">
            Message
          </label>

          <textarea
            id="notification-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Enter your announcement message..."
            rows="5"
          />

        </div>

        {/* Actions */}

        <div className="admin-notification-form-actions">

          <button
            type="submit"
            className="admin-notification-send-btn"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send to All Users"}
          </button>

        </div>

      </form>

    </div>
  );
}