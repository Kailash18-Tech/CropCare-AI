import React, { useState } from "react";
import api from "../../../api/axiosConfig";

const AdminOfficerForm = ({ onAddOfficer, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    district: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [errors, setErrors] = useState({});

  const districts = [
    "Coimbatore",
    "Erode",
    "Salem",
    "Tiruppur",
    "Namakkal",
    "Karur",
    "Madurai",
    "Thanjavur",
  ];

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
      newErrors.name = "Officer name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address";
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

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }

    if (!formData.district) {
      newErrors.district = "Please select a district";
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
        role: "OFFICER"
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
        district: formData.district,
        role: "OFFICER"
      });

      const newOfficer = userRes.data;

      if (onAddOfficer) {
        onAddOfficer(newOfficer);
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
    <div className="manage-officer-form-container">

      {/* ================================
          FORM HEADER
      ================================= */}

      <div className="manage-officer-form-header">

        <div>
          <h2>Add District Officer</h2>

          <p>
            Create a new district officer account
            for the CropCare AI platform.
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
        className="manage-officer-back-btn"
        onClick={onClose}
      >
        ← Back to Officer Management
      </button>


      {/* ================================
          FORM
      ================================= */}

      <form
        className="manage-officer-form"
        onSubmit={handleSubmit}
      >

        <div className="manage-officer-form-grid">

          {/* Officer Name */}
          <div className="manage-officer-form-group">

            <label htmlFor="officer-name">
              Officer Name
            </label>

            <input
              id="officer-name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter officer name"
            />

            {errors.name && (
              <span className="manage-officer-form-error">
                {errors.name}
              </span>
            )}

          </div>


          {/* Email */}
          <div className="manage-officer-form-group">

            <label htmlFor="officer-email">
              Email
            </label>

            <input
              id="officer-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter officer email"
            />

            {errors.email && (
              <span className="manage-officer-form-error">
                {errors.email}
              </span>
            )}

          </div>

          {/* Phone */}
          <div className="manage-officer-form-group">

            <label htmlFor="officer-phone">
              Phone Number
            </label>

            <input
              id="officer-phone"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
            />

            {errors.phone && (
              <span className="manage-officer-form-error">
                {errors.phone}
              </span>
            )}

          </div>


          {/* Password */}
          <div className="manage-officer-form-group">

            <label htmlFor="officer-password">
              Password
            </label>

            <input
              id="officer-password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
            />

            {errors.password && (
              <span className="manage-officer-form-error">
                {errors.password}
              </span>
            )}

          </div>

          {/* Confirm Password */}
          <div className="manage-officer-form-group">

            <label htmlFor="officer-confirmPassword">
              Confirm Password
            </label>

            <input
              id="officer-confirmPassword"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm password"
            />

            {errors.confirmPassword && (
              <span className="manage-officer-form-error">
                {errors.confirmPassword}
              </span>
            )}

          </div>


          {/* District */}
          <div className="manage-officer-form-group">

            <label htmlFor="officer-district">
              District
            </label>

            <select
              id="officer-district"
              name="district"
              value={formData.district}
              onChange={handleChange}
            >
              <option value="">
                Select District
              </option>

              {districts.map((district) => (
                <option
                  key={district}
                  value={district}
                >
                  {district}
                </option>
              ))}
            </select>

            {errors.district && (
              <span className="manage-officer-form-error">
                {errors.district}
              </span>
            )}

          </div>

        </div>


        {/* ================================
            ACTION
        ================================= */}

        <div className="manage-officer-form-actions">

          <button
            type="submit"
            className="manage-officer-submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Adding..." : "Add Officer"}
          </button>

        </div>

      </form>

    </div>
  );
};

export default AdminOfficerForm;