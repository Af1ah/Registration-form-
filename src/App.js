import React, { useState } from 'react';

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f9fafb',
    padding: '2rem 1rem',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  },
  formWrapper: {
    maxWidth: '28rem',
    margin: '0 auto'
  },
  formCard: {
    backgroundColor: 'white',
    borderRadius: '0.5rem',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    padding: '1.5rem'
  },
  title: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#1f2937',
    textAlign: 'center',
    marginBottom: '1.5rem'
  },
  fieldGroup: {
    marginBottom: '1rem'
  },
  label: {
    display: 'block',
    fontSize: '0.875rem',
    fontWeight: '500',
    color: '#374151',
    marginBottom: '0.25rem'
  },
  input: {
    width: '100%',
    padding: '0.5rem 0.75rem',
    border: '1px solid #d1d5db',
    borderRadius: '0.375rem',
    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    fontSize: '1rem',
    outline: 'none',
    transition: 'all 0.2s',
    boxSizing: 'border-box'
  },
  inputFocus: {
    borderColor: '#6b7280',
    boxShadow: '0 0 0 2px rgba(107, 114, 128, 0.2)'
  },
  select: {
    width: '100%',
    padding: '0.5rem 0.75rem',
    border: '1px solid #d1d5db',
    borderRadius: '0.375rem',
    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    fontSize: '1rem',
    outline: 'none',
    transition: 'all 0.2s',
    boxSizing: 'border-box',
    backgroundColor: 'white'
  },
  checkboxContainer: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.5rem'
  },
  checkbox: {
    marginTop: '0.25rem'
  },
  checkboxLabel: {
    fontSize: '0.875rem',
    color: '#374151'
  },
  errorMessage: {
    color: '#ef4444',
    fontSize: '0.75rem',
    marginTop: '0.25rem'
  },
  submitButton: {
    width: '100%',
    backgroundColor: '#000000',
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '0.375rem',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    border: 'none',
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
    marginTop: '0.5rem'
  },
  submitButtonHover: {
    backgroundColor: '#1f2937'
  },
  loginLink: {
    textAlign: 'center',
    marginTop: '1.5rem',
    fontSize: '0.875rem',
    color: '#6b7280'
  },
  link: {
    color: '#000000',
    textDecoration: 'none'
  },
  linkHover: {
    textDecoration: 'underline'
  }
};

export default function RegistrationForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    dateOfBirth: '',
    gender: '',
    terms: false
  });

  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState('');

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleFocus = (fieldName) => {
    setFocusedField(fieldName);
  };

  const handleBlur = () => {
    setFocusedField('');
  };

  const getInputStyle = (fieldName) => ({
    ...styles.input,
    ...(focusedField === fieldName ? styles.inputFocus : {})
  });

  const getSelectStyle = (fieldName) => ({
    ...styles.select,
    ...(focusedField === fieldName ? styles.inputFocus : {})
  });

  const validateForm = () => {
    const newErrors = {};

    // First Name validation
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    // Last Name validation
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Phone validation
    const phoneRegex = /^[0-9]{10}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    // Confirm Password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // Date of Birth validation
    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    }

    // Gender validation
    if (!formData.gender) {
      newErrors.gender = 'Please select your gender';
    }

    // Terms validation
    if (!formData.terms) {
      newErrors.terms = 'You must agree to the terms and conditions';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Success alert with user data
    alert(`Thank you for registering!

Registration Details:
Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Phone: ${formData.phone}
Date of Birth: ${formData.dateOfBirth}
Gender: ${formData.gender}

Your account has been created successfully!`);

    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      dateOfBirth: '',
      gender: '',
      terms: false
    });
    setErrors({});
  };

  return (
    <div style={styles.container}>
      <div style={styles.formWrapper}>
        <div style={styles.formCard}>
          <h1 style={styles.title}>
            Create Account
          </h1>
          
          <div>
            <div>
              {/* First Name */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>
                  First Name *
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  onFocus={() => handleFocus('firstName')}
                  onBlur={handleBlur}
                  style={getInputStyle('firstName')}
                  placeholder="Enter your first name"
                />
                {errors.firstName && (
                  <p style={styles.errorMessage}>{errors.firstName}</p>
                )}
              </div>

              {/* Last Name */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>
                  Last Name *
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  onFocus={() => handleFocus('lastName')}
                  onBlur={handleBlur}
                  style={getInputStyle('lastName')}
                  placeholder="Enter your last name"
                />
                {errors.lastName && (
                  <p style={styles.errorMessage}>{errors.lastName}</p>
                )}
              </div>

              {/* Email */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  onFocus={() => handleFocus('email')}
                  onBlur={handleBlur}
                  style={getInputStyle('email')}
                  placeholder="Enter your email"
                />
                {errors.email && (
                  <p style={styles.errorMessage}>{errors.email}</p>
                )}
              </div>

              {/* Phone */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  onFocus={() => handleFocus('phone')}
                  onBlur={handleBlur}
                  style={getInputStyle('phone')}
                  placeholder="Enter your phone number"
                />
                {errors.phone && (
                  <p style={styles.errorMessage}>{errors.phone}</p>
                )}
              </div>

              {/* Password */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>
                  Password *
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  onFocus={() => handleFocus('password')}
                  onBlur={handleBlur}
                  style={getInputStyle('password')}
                  placeholder="Enter your password"
                />
                {errors.password && (
                  <p style={styles.errorMessage}>{errors.password}</p>
                )}
              </div>

              {/* Confirm Password */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>
                  Confirm Password *
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  onFocus={() => handleFocus('confirmPassword')}
                  onBlur={handleBlur}
                  style={getInputStyle('confirmPassword')}
                  placeholder="Confirm your password"
                />
                {errors.confirmPassword && (
                  <p style={styles.errorMessage}>{errors.confirmPassword}</p>
                )}
              </div>

              {/* Date of Birth */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>
                  Date of Birth *
                </label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleInputChange}
                  onFocus={() => handleFocus('dateOfBirth')}
                  onBlur={handleBlur}
                  style={getInputStyle('dateOfBirth')}
                />
                {errors.dateOfBirth && (
                  <p style={styles.errorMessage}>{errors.dateOfBirth}</p>
                )}
              </div>

              {/* Gender */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>
                  Gender *
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  onFocus={() => handleFocus('gender')}
                  onBlur={handleBlur}
                  style={getSelectStyle('gender')}
                >
                  <option value="">Select your gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                  <option value="prefer-not-to-say">Prefer not to say</option>
                </select>
                {errors.gender && (
                  <p style={styles.errorMessage}>{errors.gender}</p>
                )}
              </div>

              {/* Terms and Conditions */}
              <div style={styles.fieldGroup}>
                <label style={styles.checkboxContainer}>
                  <input
                    type="checkbox"
                    name="terms"
                    checked={formData.terms}
                    onChange={handleInputChange}
                    style={styles.checkbox}
                  />
                  <span style={styles.checkboxLabel}>
                    I agree to the Terms and Conditions and Privacy Policy *
                  </span>
                </label>
                {errors.terms && (
                  <p style={styles.errorMessage}>{errors.terms}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                style={styles.submitButton}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = styles.submitButtonHover.backgroundColor;
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = styles.submitButton.backgroundColor;
                }}
              >
                Create Account
              </button>
            </div>
          </div>
        </div>

        <div style={styles.loginLink}>
          Already have an account?{' '}
          <a 
            href="#" 
            style={styles.link}
            onMouseEnter={(e) => {
              e.target.style.textDecoration = 'underline';
            }}
            onMouseLeave={(e) => {
              e.target.style.textDecoration = 'none';
            }}
          >
            Sign in here
          </a>
        </div>
      </div>
    </div>
  );
}