export function AboutUs() {
  return (
    <div className="py-12 md:py-20" style={{ backgroundColor: '#ffffff' }}>
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <h1 
          className="mb-8 text-center"
          style={{ 
            fontFamily: 'Poppins, sans-serif', 
            fontSize: 'clamp(32px, 5vw, 48px)',
            fontWeight: '800',
            color: '#003087'
          }}
        >
          About Us
        </h1>
        
        <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
          <div>
            <h2 
              className="mb-4"
              style={{ 
                fontFamily: 'Poppins, sans-serif', 
                fontSize: 'clamp(24px, 3vw, 32px)',
                fontWeight: '700',
                color: '#0c121c'
              }}
            >
              Our Mission
            </h2>
            <p 
              className="mb-4"
              style={{ 
                fontFamily: 'Rubik, sans-serif',
                fontSize: '16px',
                lineHeight: '1.8',
                color: '#0c121c',
                opacity: '0.8'
              }}
            >
              DAS Sterile Processing Training Centre is dedicated to providing world-class education and certification programs for healthcare professionals in sterile processing and infection control.
            </p>
            <p 
              style={{ 
                fontFamily: 'Rubik, sans-serif',
                fontSize: '16px',
                lineHeight: '1.8',
                color: '#0c121c',
                opacity: '0.8'
              }}
            >
              Our comprehensive training ensures that every graduate meets the highest standards of patient safety and healthcare excellence.
            </p>
          </div>
          
          <div>
            <h2 
              className="mb-4"
              style={{ 
                fontFamily: 'Poppins, sans-serif', 
                fontSize: 'clamp(24px, 3vw, 32px)',
                fontWeight: '700',
                color: '#0c121c'
              }}
            >
              Why Choose DAS?
            </h2>
            <ul className="space-y-3">
              {[
                'Industry-leading instructors with decades of experience',
                'State-of-the-art training facilities and equipment',
                'Flexible scheduling options for working professionals',
                'Comprehensive certification preparation',
                'Career support and job placement assistance'
              ].map((item, index) => (
                <li 
                  key={index}
                  className="flex items-start gap-3"
                  style={{ 
                    fontFamily: 'Rubik, sans-serif',
                    fontSize: '16px',
                    lineHeight: '1.6',
                    color: '#0c121c'
                  }}
                >
                  <span style={{ color: '#00A651', fontWeight: '700' }}>✓</span>
                  <span style={{ opacity: '0.8' }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
