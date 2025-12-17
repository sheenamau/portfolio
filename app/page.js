'use client';

import React, { useState, useEffect, useRef } from 'react';

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [activeSkill, setActiveSkill] = useState(null);
  const [scrollY, setScrollY] = useState(0);
  const [hoveredRec, setHoveredRec] = useState(null);
  const [aboutProgress, setAboutProgress] = useState(0);
  const aboutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setScrollY(window.scrollY);
      
      // Track progress through about section
      if (aboutRef.current) {
        const rect = aboutRef.current.getBoundingClientRect();
        const sectionHeight = rect.height;
        const viewportHeight = window.innerHeight;
        
        if (rect.top <= 0 && rect.bottom >= viewportHeight) {
          const progress = Math.abs(rect.top) / (sectionHeight - viewportHeight);
          setAboutProgress(Math.min(Math.max(progress, 0), 1));
        } else if (rect.bottom < viewportHeight) {
          setAboutProgress(1);
        } else {
          setAboutProgress(0);
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      id: 1,
      title: "UX/UI Case Study 01",
      category: "Product Design",
      year: "2024",
      description: "Mobile app redesign focusing on user engagement",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80"
    },
    {
      id: 2,
      title: "UX/UI Case Study 02",
      category: "Product Design",
      year: "2024",
      description: "E-commerce platform optimization",
      image: "https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?w=800&q=80"
    },
    {
      id: 3,
      title: "Brand Design",
      category: "Visual Identity",
      year: "2023-2024",
      description: "Comprehensive branding projects and visual systems",
      image: "https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?w=800&q=80"
    }
  ];

  const skills = [
    { name: "User Research", icon: "🔍" },
    { name: "Interface Design", icon: "✨" },
    { name: "Prototyping", icon: "⚡" },
    { name: "Brand Strategy", icon: "🎯" },
    { name: "Design Systems", icon: "🔧" },
    { name: "User Testing", icon: "📊" }
  ];

  const recommendations = [
    {
      name: "Guillaume-Ulrich Chifflot",
      role: "Creative Director at W Conran Design (ex W&Cie)",
      text: "I worked with Sheena for more than a year, either on advertising and branding projects, and I must say, as a Creative Director, that she's the kind of creative that really gives hope for our industries. She's passionate and full of ideas, and constantly progresses in her Art Direction skills. She has an open mind and can seize creative opportunities, follow and endure the sometime complex evolution of clients' demand, and when faced with difficulties, she has always kept going, finding new ideas or solutions and worked hand in hand with the account peoples to produce something we could be proud of. She a team player, and bring a very positive and shinny mood to the process. What more can a CD ask ?!",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
      logo: "WC"
    },
    {
      name: "Luc Wise",
      role: "Founder and CEO: The Good Company, The Good Design",
      text: "I had the opportunity to work with Sheena on many branding and advertising projects. Sheena is a very talented individual who has an excellent eye and skillset when it comes to design. She always showed proactivity and a sincere, solid passion for all aspects of brand and product design. I will always remember that in our first ever meeting / interview Sheena arrived with not 1 but 2 books of her work. Both were beautifully crafted and presented. This is just one example of her passion, her drive and her desire to do her best to constantly improve and widen her skillset. I warmly recommend Sheena to all professionals looking for talent in the world of design.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
      logo: "TGC"
    }
  ];

  const aboutSteps = [
    { text: "I believe in design with purpose", scale: 0.2 },
    { text: "Creating experiences that matter", scale: 0.4 },
    { text: "Where strategy meets creativity", scale: 0.6 },
    { text: "Building brands with soul", scale: 0.8 }
  ];

  return (
    <div className="bg-stone-50 min-h-screen">
      <style>{`
        .primrose-blue-duo {
          background-color: #444ce4;
          color: #e0ed9a;
        }
      `}</style>
      
      {/* Sticky Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-stone-50/95 backdrop-blur-sm shadow-sm py-4' : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-8">
            <div className="w-10 h-10 bg-black flex items-center justify-center">
              <span className="text-white font-light text-xl">SM</span>
            </div>
            <div>
              <h1 className="text-lg font-light tracking-tight">Sheena Maucuer</h1>
              <p className="text-xs text-stone-600 tracking-wide">Brand & Product Designer</p>
            </div>
          </div>
          <a 
            href="mailto:sheena@example.com" 
            className="text-sm tracking-wide hover:text-stone-600 transition-colors"
          >
            sheena@example.com
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-32 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative">
            <h2 className="text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-tight mb-8 relative z-10 max-w-5xl">
              Design that gives brands a spine and products a soul.
            </h2>
            {/* Floating Portrait Behind */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-80 md:w-80 md:h-96 opacity-30 z-0">
              <img 
                src="/api/placeholder/320/400" 
                alt="Sheena Maucuer"
                className="w-full h-full object-cover grayscale"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 px-6 border-t border-stone-200">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-sm tracking-widest text-stone-500 mb-16">SELECTED WORK</h3>
          <div className="space-y-1">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="border-t border-stone-200 py-8 cursor-pointer transition-all duration-300 hover:bg-stone-100"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div className="flex justify-between items-center gap-8">
                  <div className="flex-1">
                    <h4 className="text-4xl font-light tracking-tight mb-3 transition-transform duration-300"
                        style={{ transform: hoveredProject === project.id ? 'translateX(8px)' : 'translateX(0)' }}>
                      {project.title}
                    </h4>
                    <p className={`text-stone-600 text-sm transition-opacity duration-300 ${
                      hoveredProject === project.id ? 'opacity-100' : 'opacity-0'
                    }`}>
                      {project.description}
                    </p>
                  </div>
                  
                  {/* Key Visual with Parallax - BIGGER */}
                  <div className="w-96 h-56 overflow-hidden bg-stone-200 relative">
                    <div 
                      className="w-full h-full bg-cover bg-center transition-all duration-700"
                      style={{ 
                        backgroundImage: `url(${project.image})`,
                        transform: hoveredProject === project.id 
                          ? `scale(1.1) translateY(${scrollY * 0.05}px)` 
                          : `scale(1) translateY(${scrollY * 0.05}px)`
                      }}
                    >
                      <div 
                        className="absolute inset-0 transition-opacity duration-500"
                        style={{
                          opacity: hoveredProject === project.id ? 1 : 0,
                          backgroundImage: hoveredProject === project.id 
                            ? `url(${project.image})` 
                            : 'none',
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                          imageRendering: hoveredProject === project.id ? 'pixelated' : 'auto'
                        }}
                      />
                    </div>
                  </div>
                  
                  <div className="text-right w-32">
                    <p className="text-sm text-stone-600 mb-1">{project.category}</p>
                    <p className="text-xs text-stone-400">{project.year}</p>
                  </div>
                  <div className={`w-8 h-8 flex items-center justify-center transition-transform duration-300 ${
                    hoveredProject === project.id ? 'translate-x-2' : ''
                  }`}>
                    <span className="text-2xl">→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive About Section with Image Grid */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-sm tracking-widest text-stone-500 mb-16">ABOUT</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
            {/* Grid Item 1 */}
            <div className="group relative aspect-square overflow-hidden bg-stone-200 cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800&q=80"
                alt="Research"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-8">
                <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="text-4xl mb-4">🔍</div>
                  <h4 className="text-white text-2xl font-light mb-3">User Research</h4>
                  <p className="text-white/80 text-sm font-light">Understanding people to create meaningful solutions</p>
                </div>
              </div>
            </div>

            {/* Grid Item 2 */}
            <div className="group relative aspect-square overflow-hidden bg-stone-200 cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80"
                alt="Design"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-8">
                <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="text-4xl mb-4">✨</div>
                  <h4 className="text-white text-2xl font-light mb-3">Interface Design</h4>
                  <p className="text-white/80 text-sm font-light">Crafting beautiful, intuitive experiences</p>
                </div>
              </div>
            </div>

            {/* Grid Item 3 */}
            <div className="group relative aspect-square overflow-hidden bg-stone-200 cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80"
                alt="Strategy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-8">
                <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="text-4xl mb-4">🎯</div>
                  <h4 className="text-white text-2xl font-light mb-3">Brand Strategy</h4>
                  <p className="text-white/80 text-sm font-light">Building identities that resonate</p>
                </div>
              </div>
            </div>

            {/* Grid Item 4 */}
            <div className="group relative aspect-square overflow-hidden bg-stone-200 cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80"
                alt="Prototyping"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-8">
                <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="text-4xl mb-4">⚡</div>
                  <h4 className="text-white text-2xl font-light mb-3">Prototyping</h4>
                  <p className="text-white/80 text-sm font-light">Bringing ideas to life quickly</p>
                </div>
              </div>
            </div>

            {/* Grid Item 5 */}
            <div className="group relative aspect-square overflow-hidden bg-stone-200 cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80"
                alt="Systems"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-8">
                <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="text-4xl mb-4">🔧</div>
                  <h4 className="text-white text-2xl font-light mb-3">Design Systems</h4>
                  <p className="text-white/80 text-sm font-light">Creating scalable, consistent frameworks</p>
                </div>
              </div>
            </div>

            {/* Grid Item 6 */}
            <div className="group relative aspect-square overflow-hidden bg-stone-200 cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
                alt="Testing"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-8">
                <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="text-4xl mb-4">📊</div>
                  <h4 className="text-white text-2xl font-light mb-3">User Testing</h4>
                  <p className="text-white/80 text-sm font-light">Validating designs with real feedback</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bio Text Below Grid */}
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-2xl md:text-3xl font-light leading-relaxed mb-8">
              I'm a product designer who believes in the power of thoughtful design 
              to solve complex problems and create meaningful experiences.
            </p>
            <p className="text-stone-600 leading-relaxed">
              With a background in both digital product design and brand identity, 
              I bring a holistic approach to every project. My process is rooted in 
              research, iteration, and collaboration.
            </p>
          </div>
        </div>
      </section>

      {/* Recommendations Section */}
      <section className="py-32 px-6 border-t border-stone-200 bg-stone-50">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-sm tracking-widest text-stone-500 mb-16">RECOMMENDATIONS</h3>
          <div className="flex gap-8 overflow-x-auto">
            {recommendations.map((rec, index) => (
              <div 
                key={index} 
                className="group bg-stone-100 overflow-hidden flex-shrink-0 w-full md:w-1/2"
                onMouseEnter={() => setHoveredRec(index)}
                onMouseLeave={() => setHoveredRec(null)}
              >
                {/* Image Container with Slide Effect */}
                <div className="relative h-64 overflow-hidden">
                  <div 
                    className="absolute inset-0 transition-transform duration-700 ease-out"
                    style={{
                      transform: hoveredRec === index ? 'translateX(-100%)' : 'translateX(0)'
                    }}
                  >
                    <img 
                      src={rec.image} 
                      alt={rec.name}
                      className="w-full h-full object-cover grayscale"
                    />
                  </div>
                  
                  <div 
                    className="absolute inset-0 bg-black flex items-center justify-center transition-transform duration-700 ease-out"
                    style={{
                      transform: hoveredRec === index ? 'translateX(0)' : 'translateX(100%)'
                    }}
                  >
                    <span className="text-white text-6xl font-light tracking-wider">
                      {rec.logo}
                    </span>
                  </div>
                </div>

                {/* Text Content */}
                <div className="p-8 bg-white">
                  <p className="text-sm font-light leading-relaxed mb-6 text-stone-700">
                    "{rec.text}"
                  </p>
                  <div>
                    <p className="font-light text-base">{rec.name}</p>
                    <p className="text-xs text-stone-500 mt-1">{rec.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-32 px-6 bg-black text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-6xl md:text-7xl font-light tracking-tight mb-8">
            Let's create<br />something together
          </h3>
          <p className="text-stone-400 mb-12 text-lg">
            Currently available for select projects
          </p>
          <a 
            href="mailto:sheena@example.com"
            className="inline-block border border-white px-12 py-4 text-sm tracking-widest hover:bg-white hover:text-black transition-all duration-300"
          >
            GET IN TOUCH
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-black text-white border-t border-stone-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm text-stone-400">
          <p>© 2024 Sheena Maucuer</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Dribbble</a>
          </div>
        </div>
      </footer>
    </div>
  );
}