import React, { useState, useRef } from 'react';
import { Card } from 'react-bootstrap';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Calendar } from 'primereact/calendar';
import { Button } from 'primereact/button';
import axios from 'axios';
import 'primereact/resources/themes/lara-light-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import './signup.css';

const Signup = () => {
  const [dateOfBirth, setDateOfBirth] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileUploadRef = useRef(null);
  const [formData,setFormData] = useState({
    firstname:'',
    lastname:'',
    email:'',
    mobile:'',
    dob:'',
    age:'',
    password:'',
    confirmpassword:'',
    profileImage:''
  })

  const handleElements = (e) =>{
    const {name,value} = e.target
    setFormData((prevData)=>({
      ...prevData,
      [name]:value
    }))
  }

  const convertToBase64 = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedFile(file);
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          
          // Resize image to max 300x300
          const maxSize = 300;
          let { width, height } = img;
          
          if (width > height) {
            if (width > maxSize) {
              height = (height * maxSize) / width;
              width = maxSize;
            }
          } else {
            if (height > maxSize) {
              width = (width * maxSize) / height;
              height = maxSize;
            }
          }
          
          canvas.width = width;
          canvas.height = height;
          ctx.drawImage(img, 0, 0, width, height);
          
          const resizedBase64 = canvas.toDataURL('image/jpeg', 0.7);
          setFormData(prevData => ({
            ...prevData,
            profileImage: resizedBase64
          }));
          setImagePreview(resizedBase64);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setUploadedFile(null);
    setImagePreview(null);
    setFormData(prevData => ({
      ...prevData,
      profileImage: ''
    }));
    if (fileUploadRef.current) {
      fileUploadRef.current.value = '';
    }
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      firstname: formData.firstname,
      lastname: formData.lastname,
      email: formData.email,
      mobile: formData.mobile,
      dob: dateOfBirth ? dateOfBirth.toISOString().split('T')[0] : '',
      age: formData.age,
      password: formData.password,
      confirmpassword: formData.confirmpassword
      // profileImage: formData.profileImage // Temporarily removed
    };

    console.log('Payload being sent:', payload);

    try{
      console.log('Sending request to API Gateway...');
      console.log('Payload:', payload);
      const response = await axios.post('http://localhost:5000/v1/api/register', payload, {
        headers: {
          'Content-Type': 'application/json'
        },
        timeout: 30000
      })
      console.log('Response received:', response);
      console.log('Registration successful:', response.data)

      // Show success message with better styling
      const successDiv = document.createElement('div');
      successDiv.className = 'success-toast';
      successDiv.innerHTML = `
        <div style="
          position: fixed;
          top: 20px;
          right: 20px;
          background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
          color: white;
          padding: 1.5rem 2rem;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(72, 187, 120, 0.4);
          z-index: 9999;
          animation: slideIn 0.3s ease-out;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        ">
          <i class="pi pi-check-circle" style="font-size: 1.5rem;"></i>
          <span>Account created successfully! 🎉</span>
        </div>
      `;
      document.body.appendChild(successDiv);
      setTimeout(() => successDiv.remove(), 3000);

      // Reset form
      setFormData({
        firstname:'',
        lastname:'',
        email:'',
        mobile:'',
        dob:'',
        age:'',
        password:'',
        confirmpassword:'',
        profileImage:''
      });
      setDateOfBirth(null);
      setUploadedFile(null);
      setImagePreview(null);

      // Clear the file input
      if (fileUploadRef.current) {
        fileUploadRef.current.value = '';
      }

    } catch(error) {
      console.error('Full error:', error)
      console.error('Error code:', error.code)
      console.error('Error message:', error.message)
      let errorMsg = 'Registration failed. Please try again.';

      if (error.code === 'ECONNREFUSED') {
        errorMsg = 'API Gateway is not running on port 4000. Please start the API Gateway service.';
      } else if (error.code === 'ECONNABORTED') {
        errorMsg = 'Request timeout. The server is taking too long to respond.';
      } else if (error.message.includes('Network Error')) {
        errorMsg = 'Network error. Please check your internet connection and server status.';
      } else if (error.response) {
        console.error('Backend error:', error.response.data)
        console.error('Status:', error.response.status)

        if (typeof error.response.data === 'string') {
          errorMsg = error.response.data;
        } else if (error.response.data?.message) {
          if (typeof error.response.data.message === 'string') {
            errorMsg = error.response.data.message;
          } else {
            errorMsg = JSON.stringify(error.response.data.message, null, 2);
          }
        } else {
          errorMsg = JSON.stringify(error.response.data, null, 2);
        }
      }

      // Show error message with better styling
      const errorDiv = document.createElement('div');
      errorDiv.className = 'error-toast';
      errorDiv.innerHTML = `
        <div style="
          position: fixed;
          top: 20px;
          right: 20px;
          background: linear-gradient(135deg, #f56565 0%, #e53e3e 100%);
          color: white;
          padding: 1.5rem 2rem;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(245, 101, 101, 0.4);
          z-index: 9999;
          animation: slideIn 0.3s ease-out;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          max-width: 400px;
        ">
          <i class="pi pi-times-circle" style="font-size: 1.5rem;"></i>
          <span>${errorMsg}</span>
        </div>
      `;
      document.body.appendChild(errorDiv);
      setTimeout(() => errorDiv.remove(), 5000);

    } finally {
      setLoading(false);
    }
  };
  

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8"
         style={{
           background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
         }}>
      <Card className="w-full max-w-4xl shadow-2xl p-0 border-0"
            style={{
              borderRadius: '24px',
              overflow: 'hidden',
              background: 'rgba(255, 255, 255, 0.98)',
              backdropFilter: 'blur(10px)'
            }}>

        {/* Header Section */}
        <div className="text-center p-6"
             style={{
               background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
               color: 'white'
             }}>
          <div className="flex justify-center mb-3">
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '3px solid rgba(255, 255, 255, 0.3)'
            }}>
              <i className="pi pi-user-plus" style={{ fontSize: '2.5rem' }}></i>
            </div>
          </div>
          <h2 className="text-3xl font-bold mb-2">Create Your Account</h2>
          <p className="text-sm opacity-90">Join us today! Fill in your details below</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* First Name */}
          <div>
            <label className="block mb-2 font-semibold"
                   style={{ color: '#4a5568', fontSize: '0.95rem' }}>
              <i className="pi pi-user mr-2" style={{ color: '#667eea' }}></i>
              First Name <span style={{ color: '#e53e3e' }}>*</span>
            </label>
            <InputText
              className="w-full p-3"
              placeholder="Enter your first name"
              name='firstname'
              value={formData.firstname}
              onChange={handleElements}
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

          {/* Last Name */}
          <div>
            <label className="block mb-2 font-semibold"
                   style={{ color: '#4a5568', fontSize: '0.95rem' }}>
              <i className="pi pi-user mr-2" style={{ color: '#667eea' }}></i>
              Last Name <span style={{ color: '#e53e3e' }}>*</span>
            </label>
            <InputText
              className="w-full p-3"
              placeholder="Enter your last name"
              name='lastname'
              value={formData.lastname}
              onChange={handleElements}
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

          {/* Email */}
          <div>
            <label className="block mb-2 font-semibold"
                   style={{ color: '#4a5568', fontSize: '0.95rem' }}>
              <i className="pi pi-envelope mr-2" style={{ color: '#667eea' }}></i>
              Email Address <span style={{ color: '#e53e3e' }}>*</span>
            </label>
            <InputText
              className="w-full p-3"
              placeholder="your.email@example.com"
              name='email'
              type="email"
              value={formData.email}
              onChange={handleElements}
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

          {/* Mobile */}
          <div>
            <label className="block mb-2 font-semibold"
                   style={{ color: '#4a5568', fontSize: '0.95rem' }}>
              <i className="pi pi-phone mr-2" style={{ color: '#667eea' }}></i>
              Mobile Number <span style={{ color: '#e53e3e' }}>*</span>
            </label>
            <InputText
              className="w-full p-3"
              placeholder="Enter your mobile number"
              name='mobile'
              value={formData.mobile}
              onChange={handleElements}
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

          {/* DOB */}
          <div>
            <label className="block mb-2 font-semibold"
                   style={{ color: '#4a5568', fontSize: '0.95rem' }}>
              <i className="pi pi-calendar mr-2" style={{ color: '#667eea' }}></i>
              Date of Birth <span style={{ color: '#e53e3e' }}>*</span>
            </label>
            <Calendar
              className="w-full"
              placeholder="Select your date of birth"
              showIcon
              maxDate={new Date()}
              value={dateOfBirth}
              onChange={(e) => {
                setDateOfBirth(e.value);
                setFormData(prevData => ({
                  ...prevData,
                  dob: e.value
                }));
              }}
              dateFormat="dd/mm/yy"
              showButtonBar
              name='dob'
              inputStyle={{
                borderRadius: '12px',
                border: '2px solid #e2e8f0',
                padding: '0.75rem',
                fontSize: '1rem',
                width: '100%'
              }}
            />
          </div>

          {/* Age */}
          <div>
            <label className="block mb-2 font-semibold"
                   style={{ color: '#4a5568', fontSize: '0.95rem' }}>
              <i className="pi pi-hashtag mr-2" style={{ color: '#667eea' }}></i>
              Age <span style={{ color: '#e53e3e' }}>*</span>
            </label>
            <InputText
              className="w-full p-3"
              placeholder="Enter your age"
              keyfilter="int"
              name='age'
              value={formData.age}
              onChange={handleElements}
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

          {/* Password */}
          <div>
            <label className="block mb-2 font-semibold"
                   style={{ color: '#4a5568', fontSize: '0.95rem' }}>
              <i className="pi pi-lock mr-2" style={{ color: '#667eea' }}></i>
              Password <span style={{ color: '#e53e3e' }}>*</span>
            </label>
            <Password
              className="w-full"
              placeholder="Enter your password"
              toggleMask
              feedback={true}
              name='password'
              value={formData.password}
              onChange={handleElements}
              inputStyle={{
                borderRadius: '12px',
                border: '2px solid #e2e8f0',
                padding: '0.75rem',
                fontSize: '1rem',
                width: '100%'
              }}
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block mb-2 font-semibold"
                   style={{ color: '#4a5568', fontSize: '0.95rem' }}>
              <i className="pi pi-lock mr-2" style={{ color: '#667eea' }}></i>
              Confirm Password <span style={{ color: '#e53e3e' }}>*</span>
            </label>
            <Password
              className="w-full"
              placeholder="Confirm your password"
              toggleMask
              feedback={false}
              name='confirmpassword'
              value={formData.confirmpassword}
              onChange={handleElements}
              inputStyle={{
                borderRadius: '12px',
                border: '2px solid #e2e8f0',
                padding: '0.75rem',
                fontSize: '1rem',
                width: '100%'
              }}
            />
          </div>
          </div>
          {/* Profile Image Upload */}
          <div className="mt-6 md:col-span-2">
            <label className="block mb-2 font-semibold"
                   style={{ color: '#4a5568', fontSize: '0.95rem' }}>
              <i className="pi pi-image mr-2" style={{ color: '#667eea' }}></i>
              Profile Image (Optional)
            </label>
            <div style={{
              border: '2px dashed #cbd5e0',
              borderRadius: '12px',
              padding: '1.5rem',
              textAlign: 'center',
              background: '#f7fafc',
              transition: 'all 0.3s'
            }}>
              <input
                ref={fileUploadRef}
                type="file"
                id="profileImageInput"
                name="profileImage"
                accept="image/*"
                onChange={convertToBase64}
                style={{ display: 'none' }}
              />
              <label
                htmlFor="profileImageInput"
                style={{
                  display: 'inline-block',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  padding: '0.75rem 2rem',
                  fontSize: '1rem',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  transition: 'all 0.3s',
                  border: 'none'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                <i className="pi pi-upload mr-2"></i>
                Choose Profile Picture
              </label>
              {uploadedFile && (
                <div className="mt-3 p-3" style={{
                  background: '#e6fffa',
                  borderRadius: '8px',
                  border: '1px solid #81e6d9',
                  position: 'relative'
                }}>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <i className="pi pi-check-circle mr-2" style={{ color: '#38b2ac' }}></i>
                      <span style={{ color: '#234e52', fontWeight: '500' }}>
                        Selected: {uploadedFile.name}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={removeImage}
                      style={{
                        background: '#f56565',
                        color: 'white',
                        border: 'none',
                        borderRadius: '50%',
                        width: '32px',
                        height: '32px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        fontSize: '14px',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = '#e53e3e';
                        e.target.style.transform = 'scale(1.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = '#f56565';
                        e.target.style.transform = 'scale(1)';
                      }}
                    >
                      <i className="pi pi-times"></i>
                    </button>
                  </div>
                  {imagePreview && (
                    <div className="flex justify-center">
                      <img 
                        src={imagePreview} 
                        alt="Preview" 
                        style={{
                          width: '120px',
                          height: '120px',
                          objectFit: 'cover',
                          borderRadius: '12px',
                          border: '3px solid #81e6d9',
                          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                        }}
                      />
                    </div>
                  )}
                </div>
              )}
              {!uploadedFile && (
                <p className="mt-2 text-sm" style={{ color: '#718096' }}>
                  <i className="pi pi-info-circle mr-1"></i>
                  Max file size: 1MB (JPG, PNG, GIF)
                </p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-6 md:col-span-2 text-center">
            <Button
              label={loading ? "Creating Account..." : "Create Account"}
              icon={loading ? "pi pi-spin pi-spinner" : "pi pi-user-plus"}
              type="submit"
              disabled={loading}
              className="w-full md:w-auto"
              style={{
                background: loading ? '#a0aec0' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none',
                padding: '1rem 3rem',
                fontSize: '1.1rem',
                fontWeight: '600',
                borderRadius: '12px',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                transition: 'all 0.3s',
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)';
                }
              }}
              onMouseLeave={(e) => {
                if (!loading) {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
                }
              }}
            />
            <p className="mt-4 text-sm" style={{ color: '#718096' }}>
              Already have an account?
              <a href="#" style={{
                color: '#667eea',
                fontWeight: '600',
                marginLeft: '0.25rem',
                textDecoration: 'none'
              }}> Sign In</a>
            </p>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default Signup;
