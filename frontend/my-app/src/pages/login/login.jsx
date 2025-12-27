import React, { useState } from 'react';
import { Card } from 'react-bootstrap';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Checkbox } from 'primereact/checkbox';
import 'primereact/resources/themes/lara-light-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import './login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // TODO: Add login functionality here
    console.log('Login attempt:', { email, password, rememberMe });

    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="login-container" style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <Card style={{
        maxWidth: '480px',
        width: '100%',
        borderRadius: '24px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
        overflow: 'hidden',
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)'
      }}>
        {/* Header Section */}
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '2.5rem 2rem',
          textAlign: 'center',
          color: 'white'
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            background: 'rgba(255, 255, 255, 0.2)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1rem',
            backdropFilter: 'blur(10px)'
          }}>
            <i className="pi pi-sign-in" style={{ fontSize: '2.5rem' }}></i>
          </div>
          <h2 style={{
            margin: '0 0 0.5rem 0',
            fontSize: '2rem',
            fontWeight: '700'
          }}>
            Welcome Back
          </h2>
          <p style={{
            margin: 0,
            opacity: 0.95,
            fontSize: '1rem'
          }}>
            Sign in to continue to your account
          </p>
        </div>

        {/* Form Section */}
        <Card.Body style={{ padding: '2.5rem 2rem' }}>
          <form onSubmit={handleSubmit}>
            {/* Email Field */}
            <div className="mb-4">
              <label
                className="block mb-2 font-semibold"
                style={{ color: '#4a5568', fontSize: '0.95rem' }}
              >
                <i className="pi pi-envelope mr-2" style={{ color: '#667eea' }}></i>
                Email Address <span style={{ color: '#e53e3e' }}>*</span>
              </label>
              <InputText
                className="w-full p-3"
                placeholder="your.email@example.com"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  borderRadius: '12px',
                  border: '2px solid #e2e8f0',
                  fontSize: '1rem',
                  transition: 'all 0.3s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
              />
            </div>

            {/* Password Field */}
            <div className="mb-4">
              <label
                className="block mb-2 font-semibold"
                style={{ color: '#4a5568', fontSize: '0.95rem' }}
              >
                <i className="pi pi-lock mr-2" style={{ color: '#667eea' }}></i>
                Password <span style={{ color: '#e53e3e' }}>*</span>
              </label>
              <Password
                className="w-full"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                toggleMask
                feedback={false}
                required
                inputStyle={{
                  borderRadius: '12px',
                  border: '2px solid #e2e8f0',
                  padding: '0.75rem',
                  fontSize: '1rem',
                  width: '100%'
                }}
              />
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="mb-4" style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Checkbox
                  inputId="rememberMe"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.checked)}
                />
                <label
                  htmlFor="rememberMe"
                  style={{
                    color: '#4a5568',
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    userSelect: 'none'
                  }}
                >
                  Remember me
                </label>
              </div>
              <a
                href="#forgot-password"
                style={{
                  color: '#667eea',
                  fontSize: '0.9rem',
                  textDecoration: 'none',
                  fontWeight: '600',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => e.target.style.color = '#764ba2'}
                onMouseLeave={(e) => e.target.style.color = '#667eea'}
              >
                Forgot Password?
              </a>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full"
              disabled={loading}
              style={{
                background: loading ? '#a0aec0' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none',
                padding: '1rem',
                fontSize: '1.1rem',
                fontWeight: '700',
                borderRadius: '12px',
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                color: 'white'
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.5)';
                }
              }}
              onMouseLeave={(e) => {
                if (!loading) {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
                }
              }}
            >
              {loading ? (
                <>
                  <i className="pi pi-spin pi-spinner mr-2"></i>
                  Signing In...
                </>
              ) : (
                <>
                  <i className="pi pi-sign-in mr-2"></i>
                  Sign In
                </>
              )}
            </Button>
          </form>

          {/* Divider */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            margin: '2rem 0',
            gap: '1rem'
          }}>
            <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }}></div>
            <span style={{ color: '#a0aec0', fontSize: '0.9rem', fontWeight: '500' }}>OR</span>
            <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }}></div>
          </div>

          {/* Social Login Buttons */}
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
            <button
              type="button"
              style={{
                flex: 1,
                padding: '0.75rem',
                borderRadius: '12px',
                border: '2px solid #e2e8f0',
                background: 'white',
                cursor: 'pointer',
                transition: 'all 0.3s',
                fontSize: '0.95rem',
                fontWeight: '600',
                color: '#4a5568'
              }}
              onMouseEnter={(e) => {
                e.target.style.borderColor = '#667eea';
                e.target.style.background = '#f7fafc';
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = '#e2e8f0';
                e.target.style.background = 'white';
              }}
            >
              <i className="pi pi-google mr-2" style={{ color: '#ea4335' }}></i>
              Google
            </button>
            <button
              type="button"
              style={{
                flex: 1,
                padding: '0.75rem',
                borderRadius: '12px',
                border: '2px solid #e2e8f0',
                background: 'white',
                cursor: 'pointer',
                transition: 'all 0.3s',
                fontSize: '0.95rem',
                fontWeight: '600',
                color: '#4a5568'
              }}
              onMouseEnter={(e) => {
                e.target.style.borderColor = '#667eea';
                e.target.style.background = '#f7fafc';
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = '#e2e8f0';
                e.target.style.background = 'white';
              }}
            >
              <i className="pi pi-github mr-2" style={{ color: '#333' }}></i>
              GitHub
            </button>
          </div>

          {/* Sign Up Link */}
          <div style={{ textAlign: 'center' }}>
            <p style={{ color: '#718096', fontSize: '0.95rem', margin: 0 }}>
              Don't have an account?{' '}
              <a
                href="#signup"
                style={{
                  color: '#667eea',
                  fontWeight: '700',
                  textDecoration: 'none',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => e.target.style.color = '#764ba2'}
                onMouseLeave={(e) => e.target.style.color = '#667eea'}
              >
                Sign Up
              </a>
            </p>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Login;
