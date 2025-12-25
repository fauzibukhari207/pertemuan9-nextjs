export default function AboutPage() {
  return (
    <section className="min-h-screen py-16 px-4 md:px-8 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-60 h-60 bg-blue-500/5 rounded-full blur-3xl animate-pulse [animation-duration:3s]"></div>
        <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-purple-500/5 rounded-full blur-3xl animate-pulse [animation-duration:3s]"></div>
        <div className="absolute top-1/4 left-1/4 w-40 h-40 bg-cyan-500/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent bg-[length:200%_auto] animate-[gradient_3s_ease_infinite]">
                Tentang Saya
              </span>
            </h1>
            <div className="h-1 w-32 md:w-48 mx-auto bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 rounded-full"></div>
          </div>
          
          <p className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto">
            Mengenal lebih dalam tentang perjalanan, passion, dan tujuan saya dalam dunia pengembangan web
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Left Column - Profile Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <div className="group relative">
                {/* Profile Card Glow */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                
                {/* Profile Card */}
                <div className="relative rounded-3xl bg-gradient-to-br from-background/80 to-background/40 backdrop-blur-xl border border-foreground/10 shadow-xl p-8">
                  {/* Profile Image */}
                  <div className="relative w-40 h-40 mx-auto mb-6">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 animate-[spin_8s_linear_infinite] opacity-30 blur-md"></div>
                    <div className="absolute inset-2 rounded-full bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center ring-4 ring-background/50 ring-offset-4 ring-offset-background">
                      <span className="text-4xl font-bold text-white">MFB</span>
                    </div>
                  </div>
                  
                  {/* Profile Info */}
                  <div className="text-center">
                    <h2 className="text-2xl font-bold text-foreground mb-2">Muhammad Fauzi Al Bukhari</h2>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-4">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-blue-600 dark:text-blue-400 font-medium">Web Developer & Student</span>
                    </div>
                    
                    {/* Contact Info */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-3 text-foreground/70">
                        <span className="text-xl">🎓</span>
                        <span>Sistem Informasi Student</span>
                      </div>
                      <div className="flex items-center gap-3 text-foreground/70">
                        <span className="text-xl">📍</span>
                        <span>Indonesia</span>
                      </div>
                      <div className="flex items-center gap-3 text-foreground/70">
                        <span className="text-xl">💼</span>
                        <span>Web Developer</span>
                      </div>
                    </div>
                    
                    {/* Social Links */}
                    <div className="flex justify-center gap-4">
                      {[
                        { icon: '💼', label: 'LinkedIn', color: 'bg-blue-500/10 text-blue-600' },
                        { icon: '🐙', label: 'GitHub', color: 'bg-gray-800/10 text-gray-700 dark:text-gray-300' },
                        { icon: '📧', label: 'Email', color: 'bg-red-500/10 text-red-600' },
                      ].map((social) => (
                        <a
                          key={social.label}
                          href="#"
                          className={`flex items-center justify-center w-12 h-12 rounded-xl ${social.color} border border-current/20 hover:scale-110 transition-transform duration-300`}
                          title={social.label}
                        >
                          <span className="text-lg">{social.icon}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="lg:col-span-2">
            <div className="space-y-8">
              {/* About Me Card */}
              <div className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                
                <div className="relative rounded-3xl bg-gradient-to-br from-background/80 to-background/40 backdrop-blur-xl border border-foreground/10 shadow-xl p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                      <span className="text-2xl">👨‍💻</span>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground">Tentang Saya</h2>
                      <p className="text-foreground/60">Passion & Perjalanan</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <p className="text-foreground/80 leading-relaxed">
                      Saya adalah seorang mahasiswa Sistem Informasi yang memiliki ketertarikan mendalam dalam pengembangan web modern. 
                      Perjalanan saya dimulai dari keingintahuan tentang bagaimana website bekerja, hingga sekarang mampu 
                      membangun aplikai web yang kompleks menggunakan teknologi terkini.
                    </p>
                    
                    <p className="text-foreground/80 leading-relaxed">
                      Fokus utama saya saat ini adalah menguasai ekosistem <span className="text-blue-500 font-semibold">Next.js</span> dan 
                      <span className="text-cyan-500 font-semibold"> React</span>, karena saya percaya bahwa kedua teknologi ini 
                      merupakan masa depan pengembangan web frontend.
                    </p>
                    
                    <p className="text-foreground/80 leading-relaxed">
                      Website ini saya buat sebagai portofolio pribadi sekaligus mengerjakan tugas praktikum mata kuliah 
                      Teknologi Web dengan penuh dedikasi.
                    </p>
                  </div>
                </div>
              </div>

              {/* Skills Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Technical Skills */}
                <div className="group relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                  
                  <div className="relative rounded-3xl bg-gradient-to-br from-background/80 to-background/40 backdrop-blur-xl border border-foreground/10 shadow-xl p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
                        <span className="text-2xl">⚡</span>
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-foreground">Keahlian Teknis</h2>
                        <p className="text-foreground/60">Teknologi yang Dikuasai</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      {[
                        { skill: 'Next.js', level: 90, color: 'bg-blue-500' },
                        { skill: 'React.js', level: 85, color: 'bg-cyan-500' },
                        { skill: 'Tailwind CSS', level: 95, color: 'bg-teal-500' },
                        { skill: 'JavaScript', level: 80, color: 'bg-yellow-500' },
                        { skill: 'TypeScript', level: 70, color: 'bg-blue-600' },
                      ].map((item) => (
                        <div key={item.skill} className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-foreground/80 font-medium">{item.skill}</span>
                            <span className="text-foreground/60">{item.level}%</span>
                          </div>
                          <div className="h-2 bg-foreground/10 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${item.color} transition-all duration-1000`}
                              style={{ 
                                width: `${item.level}%`,
                                animation: `widthAnimation${item.level} 1s ease-out`
                              }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Interests */}
                <div className="group relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                  
                  <div className="relative rounded-3xl bg-gradient-to-br from-background/80 to-background/40 backdrop-blur-xl border border-foreground/10 shadow-xl p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center">
                        <span className="text-2xl">🌟</span>
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-foreground">Minat & Hobi</h2>
                        <p className="text-foreground/60">Di Luar Pemrograman</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-3">
                      {[
                        { icon: '📚', label: 'Membaca', color: 'bg-blue-500/10 text-blue-600' },
                        { icon: '🎵', label: 'Musik', color: 'bg-purple-500/10 text-purple-600' },
                        { icon: '🎮', label: 'Gaming', color: 'bg-green-500/10 text-green-600' },
                        { icon: '🎬', label: 'Film', color: 'bg-red-500/10 text-red-600' },
                        { icon: '🚴', label: 'Bersepeda', color: 'bg-cyan-500/10 text-cyan-600' },
                        { icon: '🍳', label: 'Memasak', color: 'bg-orange-500/10 text-orange-600' },
                      ].map((hobby) => (
                        <div
                          key={hobby.label}
                          className={`flex items-center gap-2 px-4 py-3 rounded-xl ${hobby.color} border border-current/20`}
                        >
                          <span className="text-lg">{hobby.icon}</span>
                          <span className="font-medium">{hobby.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Goals & Future Plans */}
              <div className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                
                <div className="relative rounded-3xl bg-gradient-to-br from-background/80 to-background/40 backdrop-blur-xl border border-foreground/10 shadow-xl p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                      <span className="text-2xl">🎯</span>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground">Tujuan & Rencana</h2>
                      <p className="text-foreground/60">Visi Masa Depan</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      {
                        title: 'Menjadi Full-Stack Developer',
                        description: 'Menguasai baik frontend maupun backend development',
                        icon: '🚀'
                      },
                      {
                        title: 'Membangun Startup',
                        description: 'Membuat produk teknologi yang bermanfaat',
                        icon: '💡'
                      },
                      {
                        title: 'Open Source Contributor',
                        description: 'Berkontribusi pada proyek open source',
                        icon: '🐙'
                      },
                      {
                        title: 'Tech Mentor',
                        description: 'Membagikan pengetahuan kepada developer lain',
                        icon: '👨‍🏫'
                      },
                    ].map((goal, index) => (
                      <div key={index} className="flex items-start gap-4 p-4 rounded-xl bg-foreground/5 border border-foreground/10">
                        <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                          <span className="text-xl">{goal.icon}</span>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-foreground mb-1">{goal.title}</h3>
                          <p className="text-foreground/70">{goal.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="inline-flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href="/"
              className="group px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-lg
                         hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-1
                         shadow-lg hover:shadow-xl hover:shadow-blue-900/30 flex items-center justify-center gap-3"
            >
              <span>🏠 Kembali ke Home</span>
              <span className="group-hover:-translate-x-1 transition-transform">←</span>
            </a>
            
            <a
              href="/blog"
              className="group px-8 py-4 rounded-2xl bg-foreground/5 backdrop-blur-sm border border-foreground/20 text-foreground
                         hover:bg-foreground/10 hover:border-foreground/30 transition-all duration-300
                         transform hover:-translate-y-1 font-semibold text-lg flex items-center justify-center gap-3"
            >
              <span>📝 Lihat Blog Saya</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
          
          {/* Quote */}
          <div className="max-w-2xl mx-auto">
            <div className="relative py-6 px-8 rounded-2xl bg-gradient-to-r from-background/40 to-background/20 backdrop-blur-sm border border-foreground/10">
              <span className="text-5xl text-foreground/20 absolute -top-2 left-4">"</span>
              <p className="text-foreground/80 italic text-center">
                Teknologi bukan hanya tentang kode, tetapi tentang menyelesaikan masalah dan menciptakan nilai bagi orang lain.
              </p>
              <span className="text-5xl text-foreground/20 absolute -bottom-4 right-4">"</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}