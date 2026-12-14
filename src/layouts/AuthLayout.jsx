import './AuthLayout.css';

const AuthLayout = ({ children }) => {
  return (
    <div className="auth-layout">
      <div className="auth-container">
        <div className="auth-brand">
          <div className="auth-logo">
            <div className="logo-circle">VC</div>
          </div>
          <h1 className="auth-title">Village Connect</h1>
          <p className="auth-tagline">OUR VILLAGE. OUR VOICE. OUR FUTURE.</p>
        </div>
        <div className="auth-content">
          {children}
        </div>
        <div className="auth-footer">
          <p>&copy; 2024 Village Connect. Connecting Kibiri, Building Uganda.</p>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
