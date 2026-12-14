import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import Button from '../../components/common/Button';
import { useAuth } from '../../contexts/AuthContext';
import './AuthForms.css';

const ForgotPassword = () => {
  const { resetPassword } = useAuth();
  
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!email.trim()) {
      setError('Please enter your email address');
      return;
    }

    setLoading(true);

    const { error } = await resetPassword(email);

    if (error) {
      setError(error.message || 'Failed to send reset email');
      setLoading(false);
    } else {
      setSuccess(true);
      setLoading(false);
      setEmail('');
    }
  };

  if (success) {
    return (
      <div className="auth-form">
        <div className="success-state">
          <CheckCircle size={64} className="success-icon" />
          <h2 className="auth-form-title">Check Your Email</h2>
          <p className="auth-form-subtitle">
            We've sent a password reset link to your email address. 
            Please check your inbox and follow the instructions to reset your password.
          </p>
          <Link to="/login">
            <Button fullWidth size="lg">
              <ArrowLeft size={18} />
              Back to Login
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-form">
      <h2 className="auth-form-title">Reset Password</h2>
      <p className="auth-form-subtitle">
        Enter your email address and we'll send you a link to reset your password.
      </p>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">
            <Mail size={18} />
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your.email@example.com"
            required
            autoFocus
          />
        </div>

        <Button type="submit" fullWidth size="lg" loading={loading}>
          Send Reset Link
        </Button>
      </form>

      <div className="auth-divider">
        <span>Remember your password?</span>
      </div>

      <Link to="/login">
        <Button variant="outline" fullWidth size="lg">
          <ArrowLeft size={18} />
          Back to Login
        </Button>
      </Link>
    </div>
  );
};

export default ForgotPassword;
