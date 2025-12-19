'use client';

import React, { useState, useEffect } from 'react';

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredDesign, setHoveredDesign] = useState(false);
  const [designColorIndex, setDesignColorIndex] = useState(0);
  const [hoveredBrands, setHoveredBrands] = useState(false);
  const [hoveredProducts, setHoveredProducts] = useState(false);
  const [hoveredProject, setHoveredProject] = useState(null);

  const designColors = ['#4285f4', '#34a853', '#fbbc05', '#ea4335'];

  useEffect(() => {
    let interval;
    if (hoveredDesign) {
      interval = setInterval(() => {
        setDesignColorIndex(prev => (prev + 1) % designColors.length);
      }, 250);
    }
    return () => clearInterval(interval);
  }, [hoveredDesign]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      id: 1,
      title: "Choose",
      description: "Mobile app redesign focusing on user engagement and conversion optimization",
      image: "https://zqylzexzmawtzyugrits.supabase.co/storage/v1/object/public/portfolio-img/choose-thumbnail-1200x1200.jpg",
    },
    {
      id: 2,
      title: "Sezame",
      description: "E-commerce platform with streamlined checkout flow",
      image: "https://zqylzexzmawtzyugrits.supabase.co/storage/v1/object/public/portfolio-img/sezame-thumbnail-1200x1200.jpg",
    }
  ];

  const font = { fontFamily: 'Helvetica Neue, Helvetica, Arial, sans-serif' };

  return (
    <div style={{ backgroundColor: '#fafaf8', color: '#1a1a1a', minHeight: '100vh', ...font }}>
      
      {/* Navigation */}
      <nav 
        style={{ 
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: '20px 40px',
          backgroundColor: scrolled ? 'rgba(250, 250, 248, 0.9)' : 'transparent',
          backdropFilter: scrolled ? 'blur(10px)' : 'none',
          transition: 'all 0.3s ease'
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '14px', fontWeight: 500 }}>Sheena Maucuer</span>
          <a 
            href="mailto:hi.sheenamau@gmail.com" 
            style={{ fontSize: '14px', color: '#666', textDecoration: 'none' }}
          >
            hi.sheenamau@gmail.com
          </a>
        </div>
      </nav>

      {/* Hero with Background Image */}
      <section 
        style={{ 
          minHeight: '100vh', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          padding: '120px 40px 80px',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Background Image */}
        <div 
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: 'url(https://zqylzexzmawtzyugrits.supabase.co/storage/v1/object/public/portfolio-img/sheena-img-hover-website.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.15,
            zIndex: 0
          }}
        />
        
        <div style={{ maxWidth: '900px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          
          {/* Main Headline */}
          <h1 style={{ 
            fontSize: 'clamp(32px, 5vw, 56px)', 
            fontWeight: 400, 
            lineHeight: 1.3, 
            marginBottom: '32px',
            letterSpacing: '-0.02em'
          }}>
            <span 
              style={{ 
                color: hoveredDesign ? designColors[designColorIndex] : '#999',
                transition: 'color 0.2s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={() => setHoveredDesign(true)}
              onMouseLeave={() => { setHoveredDesign(false); setDesignColorIndex(0); }}
            >
              Design
            </span>
            <span style={{ color: '#999' }}> that gives </span>
            <span 
              style={{ 
                color: '#1a1a1a', 
                fontWeight: 500,
                display: 'inline-block',
                transform: hoveredBrands ? 'translateY(-2px)' : 'translateY(0)',
                transition: 'transform 0.2s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={() => setHoveredBrands(true)}
              onMouseLeave={() => setHoveredBrands(false)}
            >
              brands
            </span>
            <span style={{ color: '#999' }}> </span>
            <span style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', color: '#1a1a1a' }}>a spine</span>
            <span style={{ color: '#999' }}> and </span>
            <span 
              style={{ 
                color: '#1a1a1a', 
                fontWeight: 500,
                display: 'inline-block',
                transform: hoveredProducts ? 'translateY(-2px)' : 'translateY(0)',
                transition: 'transform 0.2s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={() => setHoveredProducts(true)}
              onMouseLeave={() => setHoveredProducts(false)}
            >
              products
            </span>
            <span style={{ color: '#999' }}> </span>
            <span style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', color: '#1a1a1a' }}>a soul.</span>
          </h1>

          {/* Subtitle */}
          <p style={{ fontSize: '15px', color: '#666', maxWidth: '500px', margin: '0 auto', lineHeight: 1.6 }}>
            Currently rebuilding my portfolio to better reflect where I'm heading. <a href="#work" style={{ color: '#1a1a1a', textDecoration: 'underline' }}>See my work</a>
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section id="work" style={{ padding: '0 40px 120px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(2, 1fr)', 
            gap: '24px'
          }}>
            {projects.map((project) => (
              <a
                key={project.id}
                href="#"
                style={{ textDecoration: 'none', color: 'inherit' }}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div style={{ 
                  backgroundColor: '#fff',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  transition: 'transform 0.3s ease',
                  transform: hoveredProject === project.id ? 'translateY(-4px)' : 'translateY(0)',
                  height: '100%'
                }}>
                  <div style={{ aspectRatio: '1/1', overflow: 'hidden' }}>
                    <img 
                      src={project.image}
                      alt={project.title}
                      style={{ 
                        width: '100%', 
                        height: '100%', 
                        objectFit: 'cover',
                        transition: 'transform 0.6s ease',
                        transform: hoveredProject === project.id ? 'scale(1.03)' : 'scale(1)'
                      }}
                    />
                  </div>
                  <div style={{ padding: '20px 24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <h3 style={{ fontSize: '16px', fontWeight: 500, margin: 0 }}>{project.title}</h3>
                      <span style={{ fontSize: '14px', color: '#999' }}>→</span>
                    </div>
                    <p style={{ fontSize: '14px', color: '#666', margin: '8px 0 0', lineHeight: 1.5 }}>{project.description}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* About Section - Inverted colors */}
      <section style={{ padding: '80px 40px', backgroundColor: '#1a1a1a' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          
          {/* Text */}
          <div>
            <p style={{ fontSize: '13px', color: '#666', marginBottom: '24px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>About</p>
            <p style={{ fontSize: '24px', fontWeight: 400, lineHeight: 1.5, marginBottom: '24px', color: '#fafaf8' }}>
              Product Designer with a mature craft, developed through years as an Art Director and sustained through continuous hands-on work.
            </p>
            <p style={{ fontSize: '15px', color: '#999', lineHeight: 1.6, marginBottom: '24px' }}>
              Cross-cultural, and strategic by default. 💬 Bilingual in French & English.
            </p>
            <p style={{ fontSize: '15px', color: '#999', lineHeight: 1.6, marginBottom: '32px' }}>
              Based in Paris, with an expertise in craft, and a real interest in sociology and psychology. I use both to shape clear, thoughtful digital experiences with logic and intention.
            </p>
            <a 
              href="https://www.linkedin.com/in/sheena-maucuer/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ 
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '14px',
                color: '#fafaf8',
                textDecoration: 'none',
                padding: '12px 20px',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '6px',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => { e.target.style.backgroundColor = '#fafaf8'; e.target.style.color = '#1a1a1a'; }}
              onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#fafaf8'; }}
            >
              LinkedIn
              <span>↗</span>
            </a>
          </div>

          {/* Photo */}
          <div>
            <img 
              src="https://zqylzexzmawtzyugrits.supabase.co/storage/v1/object/public/portfolio-img/linkedin-sheena-maucuer-linkedin-product-design-photo.jpg"
              alt="Sheena Maucuer"
              style={{ 
                width: '100%', 
                aspectRatio: '1/1',
                objectFit: 'cover',
                borderRadius: '8px'
              }}
            />
          </div>
        </div>
      </section>

      {/* Parallax Image Section */}
      <section style={{ 
        height: '80px', 
        overflow: 'hidden',
        position: 'relative'
      }}>
        <div style={{
          position: 'absolute',
          top: '-50%',
          left: 0,
          right: 0,
          height: '200%',
          backgroundImage: 'url(https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }} />
      </section>

      {/* Testimonials Section */}
      <section style={{ padding: '80px 40px', borderTop: '1px solid rgba(0,0,0,0.06)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <p style={{ fontSize: '13px', color: '#999', marginBottom: '48px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Testimonials</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px' }}>
            {/* Testimonial 1 */}
            <div>
              {/* Image with slide effect - full width 16:9 */}
              <div 
                style={{ 
                  width: '100%', 
                  aspectRatio: '16/9',
                  borderRadius: '8px', 
                  overflow: 'hidden', 
                  marginBottom: '24px',
                  position: 'relative',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.querySelector('.img1').style.transform = 'translateX(-100%)';
                  e.currentTarget.querySelector('.img2').style.transform = 'translateX(0)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.querySelector('.img1').style.transform = 'translateX(0)';
                  e.currentTarget.querySelector('.img2').style.transform = 'translateX(100%)';
                }}
              >
                <img 
                  className="img1"
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
                  alt="Guillaume-Ulrich Chifflot"
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    transition: 'transform 0.4s ease'
                  }}
                />
                <img 
                  className="img2"
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80"
                  alt="Guillaume-Ulrich Chifflot"
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    transform: 'translateX(100%)',
                    transition: 'transform 0.4s ease'
                  }}
                />
              </div>
              
              <p style={{ fontSize: '14px', fontWeight: 500, marginBottom: '4px' }}>Guillaume-Ulrich Chifflot</p>
              <p style={{ fontSize: '13px', color: '#999', marginBottom: '16px' }}>Creative Director at W Conran Design (ex W&Cie)</p>
              <p style={{ fontSize: '15px', color: '#444', lineHeight: 1.7 }}>
                "I worked with Sheena for more than a year, either on advertising and branding projects, and I must say, as a Creative Director, that she's the kind of creative that really gives hope for our industries. She's passionate and full of ideas, and constantly progresses in her Art Direction skills. She has an open mind and can seize creative opportunities, follow and endure the sometime complex evolution of clients' demand, and when faced with difficulties, she has always kept going, finding new ideas or solutions and worked hand in hand with the account peoples to produce something we could be proud of. She's a team player, and brings a very positive and shiny mood to the process. What more can a CD ask?!"
              </p>
            </div>

            {/* Testimonial 2 */}
            <div>
              {/* Image with slide effect - full width 16:9 */}
              <div 
                style={{ 
                  width: '100%', 
                  aspectRatio: '16/9',
                  borderRadius: '8px', 
                  overflow: 'hidden', 
                  marginBottom: '24px',
                  position: 'relative',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.querySelector('.img1').style.transform = 'translateX(-100%)';
                  e.currentTarget.querySelector('.img2').style.transform = 'translateX(0)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.querySelector('.img1').style.transform = 'translateX(0)';
                  e.currentTarget.querySelector('.img2').style.transform = 'translateX(100%)';
                }}
              >
                <img 
                  className="img1"
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&q=80"
                  alt="Luc Wise"
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    transition: 'transform 0.4s ease'
                  }}
                />
                <img 
                  className="img2"
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&q=80"
                  alt="Luc Wise"
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    transform: 'translateX(100%)',
                    transition: 'transform 0.4s ease'
                  }}
                />
              </div>
              
              <p style={{ fontSize: '14px', fontWeight: 500, marginBottom: '4px' }}>Luc Wise</p>
              <p style={{ fontSize: '13px', color: '#999', marginBottom: '16px' }}>Founder and CEO: The Good Company, The Good Design</p>
              <p style={{ fontSize: '15px', color: '#444', lineHeight: 1.7 }}>
                "I had the opportunity to work with Sheena on many branding and advertising projects. Sheena is a very talented individual who has an excellent eye and skillset when it comes to design. She always showed proactivity and a sincere, solid passion for all aspects of brand and product design. I will always remember that in our first ever meeting / interview Sheena arrived with not 1 but 2 books of her work. Both were beautifully crafted and presented. This is just one example of her passion, her drive and her desire to do her best to constantly improve and widen her skillset. I warmly recommend Sheena to all professionals looking for talent in the world of design."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px', borderTop: '1px solid rgba(0,0,0,0.06)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: '13px', color: '#999' }}>
            Built with care. Click to copy: <span style={{ color: '#1a1a1a' }}>hi.sheenamau@gmail.com</span>
          </p>
          <p style={{ fontSize: '13px', color: '#999' }}>©Sheena 2024</p>
        </div>
      </footer>
    </div>
  );
}