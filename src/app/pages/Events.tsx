export function Events() {
  const events = [
    {
      title: 'Open House - Spring 2026',
      date: 'March 15, 2026',
      time: '10:00 AM - 2:00 PM',
      description: 'Join us for a campus tour and meet our instructors. Learn about our programs and ask questions.',
      color: '#FF8C42'
    },
    {
      title: 'Certification Workshop',
      date: 'April 8, 2026',
      time: '9:00 AM - 5:00 PM',
      description: 'Intensive one-day workshop preparing students for sterile processing certification exams.',
      color: '#003087'
    },
    {
      title: 'Alumni Networking Event',
      date: 'May 20, 2026',
      time: '6:00 PM - 9:00 PM',
      description: 'Connect with fellow graduates and industry professionals. Expand your network and career opportunities.',
      color: '#00A651'
    }
  ];

  return (
    <div className="py-12 md:py-20" style={{ backgroundColor: '#f8fafc' }}>
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <h1 
          className="mb-12 text-center"
          style={{ 
            fontFamily: 'Poppins, sans-serif', 
            fontSize: 'clamp(32px, 5vw, 48px)',
            fontWeight: '800',
            color: '#003087'
          }}
        >
          Upcoming Events
        </h1>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event, index) => (
            <div 
              key={index}
              className="rounded-2xl bg-white p-6 shadow-lg transition-transform hover:scale-105"
            >
              <div 
                className="mb-4 inline-block rounded-full px-4 py-1.5 text-white"
                style={{ 
                  backgroundColor: event.color,
                  fontSize: '14px',
                  fontWeight: '600',
                  fontFamily: 'Rubik, sans-serif'
                }}
              >
                {event.date}
              </div>
              <h3 
                className="mb-2"
                style={{ 
                  fontFamily: 'Poppins, sans-serif', 
                  fontSize: '22px',
                  fontWeight: '700',
                  color: '#0c121c'
                }}
              >
                {event.title}
              </h3>
              <p 
                className="mb-3"
                style={{ 
                  fontFamily: 'Rubik, sans-serif',
                  fontSize: '14px',
                  color: '#0c121c',
                  opacity: '0.6'
                }}
              >
                {event.time}
              </p>
              <p 
                style={{ 
                  fontFamily: 'Rubik, sans-serif',
                  fontSize: '15px',
                  lineHeight: '1.6',
                  color: '#0c121c',
                  opacity: '0.8'
                }}
              >
                {event.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
