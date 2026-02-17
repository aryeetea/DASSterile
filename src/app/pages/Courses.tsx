export function Courses() {
  const courses = [
    {
      title: 'Sterile Processing Fundamentals',
      duration: '12 weeks',
      level: 'Beginner',
      color: '#FF8C42',
      description: 'Comprehensive introduction to sterile processing principles, practices, and safety protocols.',
      topics: ['Decontamination', 'Sterilization Methods', 'Quality Assurance', 'Safety Protocols']
    },
    {
      title: 'Advanced Instrument Processing',
      duration: '8 weeks',
      level: 'Intermediate',
      color: '#003087',
      description: 'In-depth training on complex surgical instruments, specialized equipment, and advanced techniques.',
      topics: ['Complex Instruments', 'Equipment Maintenance', 'Inventory Management', 'Documentation']
    },
    {
      title: 'Certification Preparation',
      duration: '6 weeks',
      level: 'Advanced',
      color: '#00A651',
      description: 'Intensive exam preparation for national sterile processing certification.',
      topics: ['Exam Strategies', 'Practice Tests', 'Review Sessions', 'Final Assessment']
    },
    {
      title: 'Leadership in Sterile Processing',
      duration: '10 weeks',
      level: 'Professional',
      color: '#FF8C42',
      description: 'Develop leadership and management skills for supervisory roles in sterile processing departments.',
      topics: ['Team Management', 'Quality Control', 'Compliance', 'Process Improvement']
    }
  ];

  return (
    <div className="py-12 md:py-20" style={{ backgroundColor: '#ffffff' }}>
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <h1 
          className="mb-4 text-center"
          style={{ 
            fontFamily: 'Poppins, sans-serif', 
            fontSize: 'clamp(32px, 5vw, 48px)',
            fontWeight: '800',
            color: '#003087'
          }}
        >
          Our Courses
        </h1>
        <p 
          className="mb-12 text-center"
          style={{ 
            fontFamily: 'Rubik, sans-serif',
            fontSize: 'clamp(16px, 2vw, 18px)',
            color: '#0c121c',
            opacity: '0.7'
          }}
        >
          Choose from our comprehensive range of training programs
        </p>
        
        <div className="grid gap-8 md:grid-cols-2">
          {courses.map((course, index) => (
            <div 
              key={index}
              className="rounded-2xl border-2 bg-white p-8 shadow-md transition-shadow hover:shadow-xl"
              style={{ borderColor: course.color }}
            >
              <div className="mb-4 flex items-center justify-between">
                <span 
                  className="inline-block rounded-full px-4 py-1.5 text-white"
                  style={{ 
                    backgroundColor: course.color,
                    fontSize: '13px',
                    fontWeight: '600',
                    fontFamily: 'Rubik, sans-serif'
                  }}
                >
                  {course.level}
                </span>
                <span 
                  style={{ 
                    fontFamily: 'Rubik, sans-serif',
                    fontSize: '14px',
                    color: '#0c121c',
                    opacity: '0.6',
                    fontWeight: '500'
                  }}
                >
                  {course.duration}
                </span>
              </div>
              
              <h3 
                className="mb-3"
                style={{ 
                  fontFamily: 'Poppins, sans-serif', 
                  fontSize: '24px',
                  fontWeight: '700',
                  color: '#0c121c'
                }}
              >
                {course.title}
              </h3>
              
              <p 
                className="mb-6"
                style={{ 
                  fontFamily: 'Rubik, sans-serif',
                  fontSize: '15px',
                  lineHeight: '1.6',
                  color: '#0c121c',
                  opacity: '0.8'
                }}
              >
                {course.description}
              </p>
              
              <div className="mb-6">
                <h4 
                  className="mb-2"
                  style={{ 
                    fontFamily: 'Poppins, sans-serif', 
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#0c121c'
                  }}
                >
                  Key Topics:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {course.topics.map((topic, idx) => (
                    <span 
                      key={idx}
                      className="rounded-full px-3 py-1"
                      style={{ 
                        backgroundColor: '#f8fafc',
                        fontSize: '13px',
                        fontFamily: 'Rubik, sans-serif',
                        color: '#0c121c',
                        border: '1px solid #e5e7eb'
                      }}
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
              
              <button
                className="w-full rounded-full py-3 text-white transition-opacity hover:opacity-90"
                style={{ 
                  backgroundColor: course.color,
                  fontSize: '15px',
                  fontWeight: '600',
                  fontFamily: 'Rubik, sans-serif'
                }}
              >
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
