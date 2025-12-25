// data/posts.js
export const posts = [
  {
    id: 1,
    slug: 'belajar-nextjs',
    title: 'Belajar Next.js Dasar',
    author: 'Muhammad Fauzi Bukhari',
    date: '20 Desember 2025',
    readTime: '5 min read',
    category: 'Tutorial',
    tags: ['Next.js', 'React', 'Web Development', 'JavaScript'],
    excerpt: 'Next.js adalah framework React yang menggunakan file-based routing.',
    coverImage: '🚀',
    
    content: `
# Belajar Next.js Dasar

Next.js adalah framework React yang dikembangkan oleh **Vercel** dan digunakan untuk membangun aplikasi web modern. 

## ✨ Keunggulan Next.js

1. **File-based routing** yang intuitif
2. **Server-Side Rendering (SSR)** out of the box
3. **Static Site Generation (SSG)** untuk performa maksimal
4. **API routes** terintegrasi
5. **Optimasi gambar** otomatis

## 📁 File-Based Routing

Salah satu keunggulan utama Next.js adalah konsep file-based routing, di mana developer tidak perlu lagi mendefinisikan routing secara manual.

Dengan Next.js, setiap folder dan file di dalam direktori **app** secara otomatis menjadi sebuah route. Hal ini membuat struktur proyek lebih rapi dan mudah dipahami.

## 🔥 Fitur Lanjutan

Selain routing, Next.js juga mendukung:

- **Server Components**: Kurangi JavaScript bundle size
- **Static Site Generation (SSG)**: Build time rendering
- **Server Side Rendering (SSR)**: Real-time server rendering
- **Incremental Static Regeneration (ISR)**: Update konten tanpa rebuild

Fitur-fitur ini membantu meningkatkan performa aplikasi serta SEO dibandingkan Single Page Application biasa.

## 🎯 Kesimpulan

Karena keunggulan tersebut, Next.js sangat cocok digunakan untuk membangun blog, website perusahaan, hingga aplikasi skala besar.

---

**Ditulis oleh:** Muhammad Fauzi Bukhari  
**Tanggal:** 20 Desember 2025  
**Kategori:** Tutorial
`
  },

  {
    id: 2,
    slug: 'routing-mudah',
    title: 'Routing Sangat Mudah di Next.js',
    author: 'Muhammad Fauzi Al Bukhari',
    date: '21 Desember 2025',
    readTime: '4 min read',
    category: 'Tips & Tricks',
    tags: ['Routing', 'App Router', 'File System', 'Nested Routes'],
    excerpt: 'Cukup buat folder, otomatis jadi route. Tidak perlu konfigurasi manual lagi.',
    coverImage: '🗺️',
    
    content: `
# Routing Sangat Mudah di Next.js

Sistem routing di Next.js sangat berbeda dengan React biasa. Jika pada React kita menggunakan **react-router-dom**, di Next.js routing ditentukan oleh **struktur folder**.

## 📁 Struktur Routing

Berikut contoh struktur routing di Next.js:

\`\`\`
app/
├── page.js          → /
├── about/
│   └── page.js      → /about
└── blog/
    ├── page.js      → /blog
    └── [slug]/
        └── page.js  → /blog/:slug
\`\`\`

## 🎯 Contoh Praktis

Sebagai contoh, file \`app/blog/page.js\` otomatis akan bisa diakses melalui URL **/blog**. Jika kita membuat folder **[\`slug\`]**, maka Next.js akan mengenalinya sebagai **dynamic route**.

## ✨ Dynamic Routes

Untuk membuat dynamic route, cukup buat folder dengan nama \`[parameter]\`:

\`\`\`javascript
// app/blog/[slug]/page.js
export default function BlogPost({ params }) {
  return (
    <div>
      <h1>Blog Post: {params.slug}</h1>
    </div>
  );
}
\`\`\`

## 🚀 Keuntungan

Pendekatan ini membuat proses development menjadi lebih cepat dan minim kesalahan, karena tidak perlu lagi mengatur path secara manual.

---

**Ditulis oleh:** Muhammad Fauzi Al Bukhari  
**Tanggal:** 21 Desember 2025  
**Kategori:** Tips & Tricks
`
  },

  {
    id: 3,
    slug: 'server-components',
    title: 'Apa itu Server Components?',
    author: 'Muhammad Fauzi Al Bukhari',
    date: '22 Desember 2025',
    readTime: '6 min read',
    category: 'Konsep',
    tags: ['Server Components', 'Performance', 'RSC', 'Zero JS'],
    excerpt: 'React Server Components merender UI di server, mengurangi JavaScript bundle size hingga 70%.',
    coverImage: '⚡',
    
    content: `
# Apa itu Server Components?

Server Components adalah fitur terbaru di **React dan Next.js** yang memungkinkan komponen dirender langsung di server.

## 🎯 Perbedaan dengan Client Components

### Server Components
- Dirender di **server**
- **Tidak ada** JavaScript di client
- Bisa **direct database access**
- **Lebih cepat** loading

### Client Components
- Dirender di **browser**
- **Interaktif** (hooks, event handlers)
- **State management**
- **DOM manipulation**

## 📊 Manfaat Server Components

### 1. Reduced Bundle Size
Dengan Server Components, ukuran JavaScript yang dikirim ke browser menjadi **lebih kecil**, sehingga performa aplikasi meningkat.

### 2. Improved Security
Data sensitif seperti **API key** dapat tetap aman karena hanya diproses di server.

### 3. Faster Page Load
Karena rendering terjadi di server, **First Contentful Paint (FCP)** lebih cepat.

## 🚀 Implementasi di Next.js

Next.js 13+ secara default menggunakan **Server Components**. Untuk membuat Client Components, gunakan:

\`\`\`javascript
'use client';

export default function InteractiveComponent() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
\`\`\`

## 🎯 Kesimpulan

Fitur ini menjadikan Next.js sangat powerful untuk membangun aplikasi modern yang **cepat, aman, dan scalable**.

---

**Ditulis oleh:** Muhammad Fauzi Al Bukhari  
**Tanggal:** 22 Desember 2025  
**Kategori:** Konsep
`
  },

  {
    id: 4,
    slug: 'nextjs-optimization',
    title: 'Optimasi Performa Next.js',
    author: 'Muhammad Fauzi Bukhari',
    date: '23 Desember 2025',
    readTime: '7 min read',
    category: 'Performance',
    tags: ['Optimization', 'SSG', 'SSR', 'Caching', 'Images'],
    excerpt: 'Teknik-teknik advanced untuk mengoptimasi performa aplikasi Next.js.',
    coverImage: '🏎️',
    
    content: `
# Optimasi Performa Next.js

Next.js sudah sangat cepat, tapi ada beberapa teknik untuk membuatnya **lebih cepat lagi**.

## 🎯 Teknik Optimasi

### 1. Image Optimization
Gunakan komponen \`<Image />\` bawaan Next.js:

\`\`\`jsx
import Image from 'next/image';

export default function OptimizedImage() {
  return (
    <Image
      src="/profile.jpg"
      alt="Profile"
      width={500}
      height={300}
      priority // untuk LCP images
    />
  );
}
\`\`\`

### 2. Static Generation (SSG)
Untuk konten yang jarang berubah:

\`\`\`javascript
export async function getStaticProps() {
  return {
    props: { data },
    revalidate: 3600 // ISR: regenerate setiap 1 jam
  };
}
\`\`\`

### 3. Code Splitting
Next.js otomatis melakukan code splitting. Gunakan dynamic import untuk modul besar:

\`\`\`javascript
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('../components/HeavyComponent'), {
  loading: () => <p>Loading...</p>,
  ssr: false // hanya di client
});
\`\`\`

## 📊 Best Practices

1. **Gunakan SSG** untuk halaman statis
2. **Implement ISR** untuk konten yang update berkala
3. **Optimize images** dengan format WebP
4. **Minimize JavaScript** dengan Server Components
5. **Enable compression** (gzip/brotli)

## 🚀 Tools Monitoring

- **Lighthouse** untuk audit performa
- **WebPageTest** untuk testing global
- **Next.js Analytics** untuk metrik real-time

---

**Ditulis oleh:** Muhammad Fauzi Bukhari  
**Tanggal:** 23 Desember 2025  
**Kategori:** Performance
`
  }
];

// Helper functions
export function getFeaturedPosts() {
  return posts.slice(0, 3);
}

export function getPostsByCategory(category) {
  return posts.filter(post => post.category === category);
}

export function getRelatedPosts(currentPostId, limit = 2) {
  const currentPost = posts.find(p => p.id === currentPostId);
  if (!currentPost) return [];
  
  return posts
    .filter(p => p.id !== currentPostId)
    .filter(p => 
      p.tags.some(tag => currentPost.tags.includes(tag)) ||
      p.category === currentPost.category
    )
    .slice(0, limit);
}

// Categories for filtering
export const categories = [
  { id: 1, name: 'Tutorial', count: 1 },
  { id: 2, name: 'Tips & Tricks', count: 1 },
  { id: 3, name: 'Konsep', count: 1 },
  { id: 4, name: 'Performance', count: 1 }
];

// All unique tags
export const allTags = Array.from(new Set(posts.flatMap(post => post.tags)));