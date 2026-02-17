import { HeroSection } from '../components/HeroSection';

export function Home() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title="DAS Sterile Processing Training Centre"
        subtitle="Registration is now open for Fall Continuing Studies Courses."
        ctaText="Apply for February Admissions"
        backgroundImage="https://images.unsplash.com/photo-1770215624975-12e0db0b83ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwdHJhaW5pbmclMjBoZWFsdGhjYXJlJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3MTI5OTMwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        backgroundAlt="Medical Training"
      />

      {/* Background Color Section */}
      <section className="py-12 md:py-20" style={{ backgroundColor: '#f8fafc' }}>
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <div className="text-center">
            <h2 
              className="mb-4"
              style={{ 
                fontFamily: 'Poppins, sans-serif', 
                fontSize: 'clamp(28px, 4vw, 36px)',
                fontWeight: '700',
                color: '#0c121c'
              }}
            >
              Professional Healthcare Training
            </h2>
            <p 
              style={{ 
                fontFamily: 'Rubik, sans-serif',
                fontSize: 'clamp(16px, 2vw, 18px)',
                lineHeight: '1.6',
                color: '#0c121c',
                opacity: '0.7'
              }}
            >
              Excellence in sterile processing education
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
