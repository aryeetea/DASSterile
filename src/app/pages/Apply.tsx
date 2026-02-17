import { useState } from 'react';
import { useNavigate } from 'react-router';

export function Apply() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    zipCode: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('Application submitted successfully! We will contact you soon.');
    navigate('/');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center py-12 px-4"
      style={{
        background: 'linear-gradient(135deg, #003087 0%, #0047b3 100%)',
      }}
    >
      <div className="w-full max-w-[600px]">
        {/* Form Card */}
        <div className="rounded-3xl bg-white p-8 md:p-12 shadow-2xl">
          <h1 
            className="mb-3 text-center"
            style={{ 
              fontFamily: 'Poppins, sans-serif', 
              fontSize: 'clamp(28px, 5vw, 36px)',
              fontWeight: '800',
              color: '#003087'
            }}
          >
            Now Enrolling!
          </h1>
          
          <p 
            className="mb-8 text-center"
            style={{ 
              fontFamily: 'Rubik, sans-serif',
              fontSize: '18px',
              color: '#0c121c'
            }}
          >
            Next Start: <span style={{ color: '#FF8C42', fontWeight: '600' }}>February 20th</span>
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* First and Last Name Row */}
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="First Name"
                  required
                  className="w-full rounded-lg border-2 border-gray-200 px-4 py-3.5 transition-all focus:border-[#003087] focus:outline-none"
                  style={{ 
                    fontFamily: 'Rubik, sans-serif',
                    fontSize: '15px'
                  }}
                />
              </div>
              <div>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Last Name"
                  required
                  className="w-full rounded-lg border-2 border-gray-200 px-4 py-3.5 transition-all focus:border-[#003087] focus:outline-none"
                  style={{ 
                    fontFamily: 'Rubik, sans-serif',
                    fontSize: '15px'
                  }}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                required
                className="w-full rounded-lg border-2 border-gray-200 px-4 py-3.5 transition-all focus:border-[#003087] focus:outline-none"
                style={{ 
                  fontFamily: 'Rubik, sans-serif',
                  fontSize: '15px'
                }}
              />
            </div>

            {/* Phone and ZIP Code Row */}
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone"
                  required
                  className="w-full rounded-lg border-2 border-gray-200 px-4 py-3.5 transition-all focus:border-[#003087] focus:outline-none"
                  style={{ 
                    fontFamily: 'Rubik, sans-serif',
                    fontSize: '15px'
                  }}
                />
              </div>
              <div>
                <input
                  type="text"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleChange}
                  placeholder="ZIP Code"
                  required
                  className="w-full rounded-lg border-2 border-gray-200 px-4 py-3.5 transition-all focus:border-[#003087] focus:outline-none"
                  style={{ 
                    fontFamily: 'Rubik, sans-serif',
                    fontSize: '15px'
                  }}
                />
              </div>
            </div>

            {/* Consent Text */}
            <p 
              className="text-center"
              style={{ 
                fontFamily: 'Rubik, sans-serif',
                fontSize: '12px',
                lineHeight: '1.6',
                color: '#0c121c',
                opacity: '0.7'
              }}
            >
              By submitting this form, I consent to DAS Sterile Processing Training Centre contacting me by phone for marketing messages (including mobile and manual/autodialed means) and email using the information I have provided. I understand that my consent is not a condition of enrollment.
            </p>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full rounded-full py-4 text-white transition-all hover:opacity-90 hover:shadow-xl"
              style={{ 
                backgroundColor: '#FF8C42',
                fontSize: '17px',
                fontWeight: '700',
                fontFamily: 'Poppins, sans-serif',
                boxShadow: '0 4px 16px rgba(255, 140, 66, 0.4)'
              }}
            >
              Submit
            </button>
          </form>
        </div>

        {/* Back Link */}
        <button
          onClick={() => navigate('/')}
          className="mt-6 w-full text-center text-white transition-opacity hover:opacity-80"
          style={{ 
            fontFamily: 'Rubik, sans-serif',
            fontSize: '14px',
            fontWeight: '500'
          }}
        >
          ← Back to Home
        </button>
      </div>
    </div>
  );
}
