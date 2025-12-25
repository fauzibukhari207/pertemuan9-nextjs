export default function HomePage() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 md:px-0 py-12 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl animate-pulse [animation-duration:4s]"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl animate-pulse [animation-duration:4s]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-1 bg-gradient-to-r from-transparent via-blue-500/10 to-transparent"></div>
      </div>
      
      <div className="max-w-5xl w-full mx-auto px-4 md:px-8 relative z-10">
        {/* HERO SECTION */}
        <div className="text-center mb-16">
          {/* Profile Avatar with Animation */}
          <div className="relative inline-block mb-10">
            <div className="relative w-28 h-28 md:w-32 md:h-32 mx-auto">
              {/* Outer Glow Ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 animate-[spin_8s_linear_infinite] opacity-30 blur-md"></div>
              
              {/* Main Avatar */}
              <div className="absolute inset-2 rounded-full bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center ring-4 ring-background/50 ring-offset-4 ring-offset-background">
                <span className="text-3xl font-bold text-white">MFB</span>
              </div>
              
              {/* Online Status */}
              <div className="absolute bottom-2 right-2 md:bottom-3 md:right-3 w-5 h-5 bg-green-500 rounded-full border-2 border-background animate-pulse shadow-lg shadow-green-500/30"></div>
              
              {/* Decorative Dots */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-blue-400 rounded-full"></div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-purple-400 rounded-full"></div>
            </div>
          </div>

          {/* Name with Enhanced Gradient */}
          <div className="mb-6">
            <h1 className="text-5xl md:text-7xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent bg-[length:200%_auto] animate-[gradient_3s_ease_infinite]">
                Muhammad Fauzi Al Bukhari
              </span>
            </h1>
            
            {/* Animated Underline */}
            <div className="h-1 w-48 md:w-64 mx-auto bg-gradient-to-r from-transparent via-blue-500 to-transparent rounded-full mt-2"></div>
          </div>
          
          {/* Title Badge with Glass Effect */}
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-background/30 backdrop-blur-xl border border-foreground/10 shadow-lg shadow-black/5 mb-8 animate-[fade-in_0.8s_ease-out]">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse"></div>
              <p className="text-lg md:text-xl font-medium text-foreground/90">
                <span className="bg-gradient-to-r from-foreground/90 to-foreground/70 bg-clip-text text-transparent">
                  Web Developer • Next.js Enthusiast • information Systems Student • Universita Ahmad Dahlan
                </span>
              </p>
            </div>
          </div>

          {/* Description Card with Glass Morphism */}
          <div className="max-w-3xl mx-auto mb-12">
            <div className="relative group">
              {/* Card Glow Effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
              
              {/* Description Content */}
              <div className="relative px-8 py-8 rounded-2xl bg-gradient-to-br from-background/80 to-background/40 backdrop-blur-xl border border-foreground/10 shadow-xl">
                <p className="text-lg md:text-xl leading-relaxed text-foreground/85">
                  Saya adalah mahasiswa Sistem Informasi yang sangat tertarik pada pengembangan
                  web modern menggunakan teknologi terkini seperti{' '}
                  <span className="relative inline-block">
                    <span className="text-blue-500 dark:text-blue-400 font-semibold">Next.js</span>
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-500/30 rounded-full"></span>
                  </span>
                  ,{' '}
                  <span className="relative inline-block">
                    <span className="text-cyan-500 dark:text-cyan-400 font-semibold">React</span>
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-cyan-500/30 rounded-full"></span>
                  </span>
                  , dan{' '}
                  <span className="relative inline-block">
                    <span className="text-teal-500 dark:text-teal-400 font-semibold">Tailwind CSS</span>
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-teal-500/30 rounded-full"></span>
                  </span>
                  . Website ini saya buat sebagai portofolio pribadi sekaligus 
                  mengerjakan tugas praktikum mata kuliah Teknologi Web dengan penuh dedikasi.
                </p>
                
                {/* Corner Decorations */}
                <div className="absolute top-4 left-4 w-3 h-3 border-t border-l border-foreground/20 rounded-tl-lg"></div>
                <div className="absolute top-4 right-4 w-3 h-3 border-t border-r border-foreground/20 rounded-tr-lg"></div>
                <div className="absolute bottom-4 left-4 w-3 h-3 border-b border-l border-foreground/20 rounded-bl-lg"></div>
                <div className="absolute bottom-4 right-4 w-3 h-3 border-b border-r border-foreground/20 rounded-br-lg"></div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA BUTTONS with Enhanced Effects */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-5 mb-20 px-4">
          <a
            href="/blog"
            className="group relative px-10 py-5 rounded-2xl text-lg font-semibold overflow-hidden transition-all duration-500 w-full sm:w-auto"
          >
            {/* Button Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 opacity-100 group-hover:opacity-90 transition-opacity duration-500"></div>
            
            {/* Button Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            
            {/* Button Content */}
            <span className="relative flex items-center justify-center gap-3 text-white">
              <span className="text-xl">📝</span>
              <span>Lihat Blog Saya</span>
              <span className="transform group-hover:translate-x-2 transition-transform duration-300">→</span>
            </span>
            
            {/* Button Border Animation */}
            <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-white/30 transition-all duration-500"></div>
          </a>

          <a
            href="/about"
            className="group relative px-10 py-5 rounded-2xl text-lg font-semibold overflow-hidden transition-all duration-500 w-full sm:w-auto border-2"
          >
            {/* Glass Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-foreground/5 to-foreground/10 backdrop-blur-sm group-hover:from-foreground/10 group-hover:to-foreground/15 transition-all duration-500"></div>
            
            {/* Border Gradient */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
            
            {/* Button Content */}
            <span className="relative flex items-center justify-center gap-3 text-foreground">
              <span className="text-xl">👨‍💻</span>
              <span>Lebih Lengkap Tentang Saya</span>
              <span className="transform group-hover:rotate-90 transition-transform duration-300">↗</span>
            </span>
            
            {/* Hover Border Effect */}
            <div className="absolute inset-0 rounded-2xl border border-foreground/20 group-hover:border-foreground/40 transition-all duration-500"></div>
          </a>
        </div>

        {/* SKILLS SECTION with Modern Cards */}
        <div className="px-4 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                  Alat yang Dikuasai
                </span>
                <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 rounded-full"></div>
              </span>
            </h2>
            <p className="text-foreground/60 max-w-md mx-auto">
              Teknologi modern yang saya gunakan dalam pengembangan web
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { 
                name: 'Next.js', 
                icon: '⚡',
                gradient: 'from-gray-900 to-black',
                lightGradient: 'from-gray-100 to-gray-200',
                color: 'text-gray-300',
                lightColor: 'text-gray-800'
              },
              { 
                name: 'React', 
                icon: '⚛️',
                gradient: 'from-blue-900/80 to-cyan-900/80',
                lightGradient: 'from-blue-100 to-cyan-100',
                color: 'text-blue-300',
                lightColor: 'text-blue-800'
              },
              { 
                name: 'Tailwind CSS', 
                icon: '🎨',
                gradient: 'from-teal-900/80 to-emerald-900/80',
                lightGradient: 'from-teal-100 to-emerald-100',
                color: 'text-teal-300',
                lightColor: 'text-teal-800'
              },
              { 
                name: 'JavaScript', 
                icon: '📜',
                gradient: 'from-yellow-900/80 to-amber-900/80',
                lightGradient: 'from-yellow-100 to-amber-100',
                color: 'text-amber-300',
                lightColor: 'text-amber-800'
              },
            ].map((skill, index) => (
              <div
                key={skill.name}
                className="group relative animate-[fade-in_0.8s_ease-out]"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Card Glow Effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-cyan-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                
                {/* Skill Card */}
                <div className={`
                  relative py-8 px-6 rounded-2xl backdrop-blur-xl border border-foreground/10
                  dark:${skill.gradient} ${skill.lightGradient}
                  transition-all duration-500 group-hover:scale-105 group-hover:-translate-y-2
                  shadow-lg group-hover:shadow-2xl group-hover:shadow-black/20
                  flex flex-col items-center justify-center cursor-pointer overflow-hidden
                `}>
                  {/* Floating Background Icon */}
                  <div className="absolute -right-6 -bottom-6 text-8xl opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                    {skill.icon}
                  </div>
                  
                  {/* Main Icon */}
                  <div className="relative z-10 text-5xl mb-4 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                    {skill.icon}
                  </div>
                  
                  {/* Skill Name */}
                  <div className={`relative z-10 text-xl font-bold mb-2 dark:${skill.color} ${skill.lightColor} group-hover:text-white dark:group-hover:text-white transition-colors duration-300`}>
                    {skill.name}
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="w-24 h-1.5 bg-foreground/10 rounded-full overflow-hidden mt-2">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-1000"
                      style={{ 
                        width: '0%',
                        animation: `width 1s ${index * 0.2}s ease-out forwards`
                      }}
                    ></div>
                  </div>
                  
                  {/* Hover Effect Line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FOOTER with Enhanced Style */}
        <div className="px-4">
          <div className="max-w-3xl mx-auto">
            <div className="relative py-8 px-8 rounded-2xl bg-gradient-to-br from-background/60 to-background/30 backdrop-blur-xl border border-foreground/10 shadow-lg">
              <div className="text-center">
                <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-6 mb-4">
                  <p className="text-foreground/80 text-sm md:text-base font-medium">
                    Website ini dibangun dengan teknologi modern:
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-sm font-medium border border-blue-500/20">
                      Next.js 14
                    </span>
                    <span className="px-3 py-1.5 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-sm font-medium border border-cyan-500/20">
                      React 18
                    </span>
                    <span className="px-3 py-1.5 rounded-full bg-teal-500/10 text-teal-600 dark:text-teal-400 text-sm font-medium border border-teal-500/20">
                      Tailwind CSS
                    </span>
                  </div>
                </div>
                <p className="text-foreground/60 text-sm">
                  Portofolio Pribadi • Tugas Praktikum Teknologi Web • © {new Date().getFullYear()}
                </p>
              </div>
              
              {/* Corner Accents */}
              <div className="absolute top-3 left-3 w-2 h-2 bg-blue-500 rounded-full opacity-50"></div>
              <div className="absolute top-3 right-3 w-2 h-2 bg-purple-500 rounded-full opacity-50"></div>
              <div className="absolute bottom-3 left-3 w-2 h-2 bg-cyan-500 rounded-full opacity-50"></div>
              <div className="absolute bottom-3 right-3 w-2 h-2 bg-teal-500 rounded-full opacity-50"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}