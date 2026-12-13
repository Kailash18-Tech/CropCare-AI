import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import '../../styles/Login.css';

export default function Login() {
  const [selectedRole, setSelectedRole] = useState('FARMER');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { user, login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      if (user.role === 'FARMER') {
        navigate('/farmer');
      } else if (user.role === 'OFFICER') {
        navigate('/officer');
      } else if (user.role === 'ADMIN') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    }
  }, [user, navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      // Pass the selected role if needed by the backend, or just rely on email/password
      await login(email, password);
    } catch (err) {
      setError(err.message || (typeof err === 'string' ? err : 'An error occurred during login'));
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-container">

        <div className="auth-card">

          {/* Header */}
          <div className="auth-header">
            <h1>Welcome back</h1>

            <p>
              Sign in to your CropCare AI account
            </p>
          </div>

          {/* Role Selection */}
          <div className="role-selection">

            <button
              type="button"
              className={`role-option ${
                selectedRole === 'farmer' ? 'active' : ''
              }`}
              onClick={() => setSelectedRole('farmer')}
            >
              <span className="role-icon">👨‍🌾</span>
              <span>Farmer</span>
            </button>

            <button
              type="button"
              className={`role-option ${
                selectedRole === 'districtOfficer' ? 'active' : ''
              }`}
              onClick={() => setSelectedRole('districtOfficer')}
            >
              <span className="role-icon">👨‍💼</span>
              <span>District Officer</span>
            </button>

            <button
              type="button"
              className={`role-option ${
                selectedRole === 'admin' ? 'active' : ''
              }`}
              onClick={() => setSelectedRole('admin')}
            >
              <span className="role-icon">⚙️</span>
              <span>Admin</span>
            </button>

          </div>

          {/* Login Form */}
          <form
            className="auth-form"
            onSubmit={handleSubmit}
          >

            {error && (
              <div className="auth-error" style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>
                {error}
              </div>
            )}

            {/* Email / Phone */}
            <div className="form-group">
              <label htmlFor="email">
                Email or phone
              </label>

              <input
                type="text"
                id="email"
                name="email"
                placeholder="you@example.com"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password */}
            <div className="form-group">
              <label htmlFor="password">
                Password
              </label>

              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              {/* Forgot Password */}
              <div className="forgot-password">
                <Link to="/forgot-password">
                  Forgot password?
                </Link>
              </div>
            </div>

            {/* Sign In */}
            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>

          </form>

          {/* Signup */}
          <div className="auth-footer">
            <span>
              Don't have an account?
            </span>

            <Link to="/signup">
              Create one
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