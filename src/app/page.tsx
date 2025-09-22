export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600 flex items-center justify-center px-6">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">
        
      
        <section>
          <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
            Bring Nature Into Your Home 🌱
          </h1>
          <p className="text-white/90 text-lg mb-6">
            Discover indoor and outdoor plants, tips for plant care, and create 
            a greener lifestyle with our easy-to-follow guides.
          </p>
          
        </section>

       
        <section className="flex justify-center">
          <img
            src="/images.webp"
            alt="Plant"
            className="w-80 h-auto rounded-2xl shadow-lg border-4 border-white/30"
          />
        </section>
      </div>
    </main>
  );
}
