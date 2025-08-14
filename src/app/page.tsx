import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Hero Section */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 z-0 opacity-50">
          <Image 
            src="/trex-silhouette.svg" 
            alt="Dinosaur silhouette" 
            fill 
            className="object-cover object-center"
            priority
          />
        </div>
        
        {/* Content */}
        <div className="z-10 text-center p-5 max-w-5xl relative">
          <div className="flex justify-center mb-8">
            <Image
              src="/jurassic-logo.svg"
              alt="JurassicPark logo"
              width={280}
              height={120}
              priority
              className="mb-6"
            />
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 tracking-tight">
            <span className="text-amber-400">Welcome to the Future of</span> 
            <br />
            <span className="text-white">Prehistoric Experience</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Where technology brings the wonders of the prehistoric world to life.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
            <a 
              href="#learn-more" 
              className="bg-amber-500 hover:bg-amber-600 text-black px-8 py-3 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105"
            >
              Learn More
            </a>
            <a 
              href="#contact" 
              className="bg-transparent border-2 border-white hover:border-amber-400 hover:text-amber-400 px-8 py-3 rounded-lg font-bold text-lg transition-all duration-300"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>

      {/* About Section */}
      <section id="learn-more" className="bg-zinc-900 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center text-amber-400">
            Life Finds a Way
          </h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-black/30 p-8 rounded-lg border border-amber-800/30 transform transition-all duration-300 hover:scale-105">
              <div className="text-4xl mb-4 text-amber-500">🦖</div>
              <h3 className="text-xl font-bold mb-3 text-white">Authentic Experience</h3>
              <p className="text-gray-400">
                Our genetically engineered dinosaurs provide the most authentic prehistoric experience ever created.
              </p>
            </div>
            <div className="bg-black/30 p-8 rounded-lg border border-amber-800/30 transform transition-all duration-300 hover:scale-105">
              <div className="text-4xl mb-4 text-amber-500">🧬</div>
              <h3 className="text-xl font-bold mb-3 text-white">Cutting-Edge Science</h3>
              <p className="text-gray-400">
                Using revolutionary genetic technology, we've brought extinct species back to life for educational and entertainment purposes.
              </p>
            </div>
            <div className="bg-black/30 p-8 rounded-lg border border-amber-800/30 transform transition-all duration-300 hover:scale-105">
              <div className="text-4xl mb-4 text-amber-500">🏝️</div>
              <h3 className="text-xl font-bold mb-3 text-white">Immersive Parks</h3>
              <p className="text-gray-400">
                Visit our state-of-the-art facilities designed to showcase prehistoric wonders in complete safety.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-black py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-white">
            What Makes Us <span className="text-amber-400">Unique</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-10">
            <div className="flex items-start space-x-4">
              <div className="bg-amber-500 p-3 rounded-lg text-black font-bold">01</div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-white">Genetic Precision</h3>
                <p className="text-gray-400">
                  Our DNA sequencing technology achieves 99.8% genetic accuracy, creating the most authentic dinosaur specimens in existence.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-amber-500 p-3 rounded-lg text-black font-bold">02</div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-white">Behavioral Research</h3>
                <p className="text-gray-400">
                  Advanced AI and machine learning helps us understand and predict prehistoric behavioral patterns.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-amber-500 p-3 rounded-lg text-black font-bold">03</div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-white">Safety Protocols</h3>
                <p className="text-gray-400">
                  Multi-layered containment systems and innovative security measures ensure visitor safety at all times.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-amber-500 p-3 rounded-lg text-black font-bold">04</div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-white">Educational Value</h3>
                <p className="text-gray-400">
                  Our parks serve as living museums, offering unparalleled educational experiences for visitors of all ages.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-zinc-900 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center text-amber-400">
            Get In Touch
          </h2>
          <div className="max-w-xl mx-auto bg-black/30 p-8 rounded-lg border border-amber-800/30">
            <p className="text-gray-300 mb-6 text-center">
              Interested in learning more about JurassicPark? Reach out to us for investment opportunities, partnership inquiries, or to reserve your visit.
            </p>
            <div className="flex justify-center mb-6">
              <a
                href="mailto:fridolin.haugg@gmail.com"
                className="text-amber-400 hover:text-amber-300 text-lg font-medium flex items-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 mr-2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                fridolin.haugg@gmail.com
              </a>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm">
                &copy; {new Date().getFullYear()} JurassicPark. All rights reserved. Life finds a way.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-6 border-t border-gray-800">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          <p>This is a fictional website. JurassicPark is not a real company and any resemblance to actual companies is coincidental.</p>
          <p className="mt-2">
            Deployed on{" "}
            <a href="https://vercel.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-amber-400">
              Vercel
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
