import { useState } from 'react';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What are the admission requirements?',
      answer: 'Applicants must have a high school diploma or equivalent, be at least 18 years old, and pass a background check. Medical terminology knowledge is recommended but not required.'
    },
    {
      question: 'How long does the program take to complete?',
      answer: 'Our core Sterile Processing Fundamentals program is 12 weeks long. Additional advanced courses range from 6-10 weeks. Full-time and part-time options are available.'
    },
    {
      question: 'Is financial aid available?',
      answer: 'Yes, we offer various financial assistance options including payment plans, scholarships, and accept federal student aid for eligible programs.'
    },
    {
      question: 'What certification will I receive?',
      answer: 'Upon completion, you will be prepared to sit for the Certified Registered Central Service Technician (CRCST) exam. Our program meets all certification body requirements.'
    },
    {
      question: 'Do you offer job placement assistance?',
      answer: 'Absolutely! We have strong partnerships with local healthcare facilities and provide career counseling, resume assistance, and interview preparation.'
    },
    {
      question: 'Can I take classes online?',
      answer: 'We offer a hybrid model with online theoretical coursework and hands-on laboratory sessions that must be completed in person at our facility.'
    },
    {
      question: 'What is the class size?',
      answer: 'We maintain small class sizes with a maximum of 15-20 students to ensure personalized attention and hands-on practice for every student.'
    },
    {
      question: 'What are the career prospects after graduation?',
      answer: 'Sterile processing technicians are in high demand. Graduates typically find employment in hospitals, surgical centers, dental offices, and medical device companies with competitive salaries.'
    }
  ];

  return (
    <div className="py-12 md:py-20" style={{ backgroundColor: '#f8fafc' }}>
      <div className="mx-auto max-w-[900px] px-4 md:px-8">
        <h1 
          className="mb-4 text-center"
          style={{ 
            fontFamily: 'Poppins, sans-serif', 
            fontSize: 'clamp(32px, 5vw, 48px)',
            fontWeight: '800',
            color: '#003087'
          }}
        >
          Frequently Asked Questions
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
          Find answers to common questions about our programs
        </p>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-lg"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 text-left transition-colors hover:bg-gray-50"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 
                    style={{ 
                      fontFamily: 'Poppins, sans-serif', 
                      fontSize: '18px',
                      fontWeight: '600',
                      color: '#0c121c'
                    }}
                  >
                    {faq.question}
                  </h3>
                  <span 
                    className="transition-transform"
                    style={{ 
                      transform: openIndex === index ? 'rotate(180deg)' : 'rotate(0deg)',
                      fontSize: '24px',
                      color: '#003087',
                      fontWeight: '700'
                    }}
                  >
                    ↓
                  </span>
                </div>
              </button>
              
              {openIndex === index && (
                <div 
                  className="px-6 pb-5"
                  style={{ 
                    fontFamily: 'Rubik, sans-serif',
                    fontSize: '15px',
                    lineHeight: '1.7',
                    color: '#0c121c',
                    opacity: '0.8'
                  }}
                >
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
