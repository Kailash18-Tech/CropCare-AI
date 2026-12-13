import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axiosConfig';
import '../../styles/Signup.css';

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { register, login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      return setError('Passwords do not match');
    }

    setLoading(true);

    try {
      // 1. Register credentials via auth-service
      await register({
        email,
        password,
        role: 'FARMER'
      });

      // 2. Immediately login to get the auto-generated userId
      const userData = await login(email, password);

      // 3. Create the profile via user-service to save fullName and phone
      await api.post('/users', {
        userId: userData.id,
        fullName: fullName,
        email: email,
        phone: phone,
        role: 'FARMER'
      });

      // 4. Registration and profile creation complete, redirect to dashboard
      navigate('/farmer-dashboard');
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page signup-page">
      <div className="auth-container">

        {/* Brand */}
        <Link to="/" className="auth-brand">
          <span className="auth-brand-mark">✓</span>

          <span className="auth-brand-name">
            CropCare<span>AI</span>
          </span>
        </Link>

        {/* Signup Card */}
        <div className="auth-card signup-card">

          {/* Header */}
          <div className="auth-header">
            <h1>Create your account</h1>

            <p>
              Join CropCare AI and access smart farming assistance.
            </p>
          </div>

          {/* Farmer Role */}
          <div className="signup-role">
            <span className="signup-role-icon">👨‍🌾</span>

            <div>
              <strong>Farmer account</strong>

              <p>
                Create an account to access CropCare AI services.
              </p>
            </div>
          </div>

          {/* Signup Form */}
          <form
            className="auth-form"
            onSubmit={handleSubmit}
          >

            {error && (
              <div className="auth-error" style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>
                {error}
              </div>
            )}

            {/* Full Name */}
            <div className="form-group">
              <label htmlFor="fullName">
                Full name
              </label>

              <input
                type="text"
                id="fullName"
                name="fullName"
                placeholder="Enter your full name"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            {/* Email */}
            <div className="form-group">
              <label htmlFor="email">
                Email address
              </label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Phone */}
            <div className="form-group">
              <label htmlFor="phone">
                Phone number
              </label>

              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Enter your phone number"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            {/* Password */}
            <div className="form-group">
              <label htmlFor="password">
                Password
              </label>

              <div className="password-input">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  placeholder="Create a password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  aria-label={
                    showPassword
                      ? 'Hide password'
                      : 'Show password'
                  }
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="form-group">
              <label htmlFor="confirmPassword">
                Confirm password
              </label>

              <div className="password-input">
                <input
                  type={
                    showConfirmPassword
                      ? 'text'
                      : 'password'
                  }
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                  aria-label={
                    showConfirmPassword
                      ? 'Hide password'
                      : 'Show password'
                  }
                >
                  {showConfirmPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {/* Terms */}
            <label className="terms-row">
              <input
                type="checkbox"
                name="terms"
                required
              />

              <span>
                I agree to the CropCare AI terms and
                privacy policy.
              </span>
            </label>

            {/* Create Account */}
            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading ? 'Creating account...' : 'Create account'}
            </button>

          </form>

          {/* Login */}
          <div className="auth-footer">
            <span>
              Already have an account?
            </span>

            <Link to="/login">
              Sign in
            </Link>
          </div>

        </div>

        {/* Back Home */}
        <Link
          to="/"
          className="back-home"
        >
          ← Back to home
        </Link>

      </div>
    </main>
  );
}