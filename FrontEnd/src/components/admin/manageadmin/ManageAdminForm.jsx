import React, { useState } from "react";
import api from "../../../api/axiosConfig";

const ManageAdminForm = ({ onAddAdmin, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password =
        "Password must be at least 6 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. Create credential in auth-service (admin-protected endpoint)
      const authRes = await api.post("/auth/admin/users", {
        email: formData.email.trim(),
        password: formData.password,
        role: "ADMIN"
      });

      const userId = authRes.data?.userId;

      if (!userId) {
        throw new Error("Registration succeeded but no user ID was returned.");
      }

      // 2. Create profile in user-service
      const userRes = await api.post("/users", {
        userId: userId,
        fullName: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        role: "ADMIN"
      });

      const newAdmin = userRes.data;

      if (onAddAdmin) {
        onAddAdmin(newAdmin);
      }

      if (onClose) {
        onClose();
      }
    } catch (error) {
      if (error.response && error.response.config.url.includes("/users")) {
        setSubmitError("Credentials created, but profile creation failed: " + (error.response.data?.message || "Unknown error") + ". Architectural Limitation: The authentication account may be orphaned.");
      } else {
        setSubmitError(error.response?.data?.message || error.message || "An unexpected error occurred.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="manage-admin-form-container">

      {/* ================================
          FORM HEADER
      ================================= */}

      <div className="manage-admin-form-header">

        <div>
          <h2>Add Administrator</h2>

          <p>
            Enter the details of the new administrator.
          </p>
        </div>

      </div>

      {submitError && (
        <div style={{ color: "red", backgroundColor: "#ffe6e6", padding: "10px", borderRadius: "5px", marginBottom: "15px", marginTop: "15px", border: "1px solid red" }}>
          <strong>Error:</strong> {submitError}
        </div>
      )}

      {/* ================================
          BACK BUTTON
      ================================= */}

      <button
        type="button"
        className="manage-admin-back-btn"
        onClick={onClose}
      >
        ← Back to Manage Admins
      </button>

      {/* ================================
          FORM
      ================================= */}

      <form
        className="manage-admin-form"
        onSubmit={handleSubmit}
      >

        <div className="manage-admin-form-grid">

          {/* Name */}
          <div className="manage-admin-form-group">
            <label htmlFor="admin-name">
              Name
            </label>
            <input
              id="admin-name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter admin name"
            />
            {errors.name && (
              <span className="manage-admin-form-error">
                {errors.name}
              </span>
            )}
          </div>

          {/* Email */}
          <div className="manage-admin-form-group">
            <label htmlFor="admin-email">
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter admin email"
            />
            {errors.email && (
              <span className="manage-admin-form-error">
                {errors.email}
              </span>
            )}
          </div>

          {/* Phone */}
          <div className="manage-admin-form-group">
            <label htmlFor="admin-phone">
              Phone Number
            </label>
            <input
              id="admin-phone"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
            />
            {errors.phone && (
              <span className="manage-admin-form-error">
                {errors.phone}
              </span>
            )}
          </div>

          {/* Password */}
          <div className="manage-admin-form-group">
            <label htmlFor="admin-password">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter admin password"
            />
            {errors.password && (
              <span className="manage-admin-form-error">
                {errors.password}
              </span>
            )}
          </div>

          {/* Confirm Password */}
          <div className="manage-admin-form-group">
            <label htmlFor="admin-confirmPassword">
              Confirm Password
            </label>
            <input
              id="admin-confirmPassword"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm password"
            />
            {errors.confirmPassword && (
              <span className="manage-admin-form-error">
                {errors.confirmPassword}
              </span>
            )}
          </div>

        </div>

        {/* ================================
            FORM ACTIONS
        ================================= */}

        <div className="manage-admin-form-actions">
          <button
            type="submit"
            className="manage-admin-submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Adding..." : "Add Admin"}
          </button>
        </div>

      </form>

    </div>
  );
};

export default ManageAdminForm;