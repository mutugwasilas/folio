export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-5">
      <h1 className="text-5xl md:text-7xl font-bold font-ovo mb-6 animate-fade-in">
        Design. Develop. Deploy.
      </h1>
      <p className="text-lg md:text-xl font-outfit text-gray-600 max-w-2xl mb-10">
        I build high-performance, visually stunning web applications that provide exceptional user experiences.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <a href="/projects" className="bg-black text-white px-8 py-3 rounded-full font-outfit hover:bg-gray-800 transition">View My Work</a>
        <a href="/contact" className="border border-black px-8 py-3 rounded-full font-outfit hover:bg-black hover:text-white transition">Get In Touch</a>
      </div>
    </main>
  );
}
