export const posts = [
  {
    id: 1,
    slug: 'belajar-nextjs',
    title: 'Belajar Next.js Dasar',
    author: 'Muhammad Fauzi Bukhari',
    date: '20 Desember 2025',

    excerpt:
      'Next.js adalah framework React yang menggunakan file-based routing.',

    content: `
Next.js adalah framework React yang dikembangkan oleh Vercel dan digunakan untuk
membangun aplikasi web modern. Salah satu keunggulan utama Next.js adalah konsep
file-based routing, di mana developer tidak perlu lagi mendefinisikan routing secara manual.

Dengan Next.js, setiap folder dan file di dalam direktori app secara otomatis menjadi
sebuah route. Hal ini membuat struktur proyek lebih rapi dan mudah dipahami.

Selain routing, Next.js juga mendukung Server Components, Static Site Generation (SSG),
dan Server Side Rendering (SSR). Fitur-fitur ini membantu meningkatkan performa aplikasi
serta SEO dibandingkan Single Page Application biasa.

Karena keunggulan tersebut, Next.js sangat cocok digunakan untuk membangun blog,
website perusahaan, hingga aplikasi skala besar.
`,
  },

  {
    id: 2,
    slug: 'routing-mudah',
    title: 'Routing Sangat Mudah',
    author: 'Muhammad Fauzi Al Bukhari',
    date: '21 Desember 2025',

    excerpt:
      'Cukup buat folder, otomatis jadi route.',

    content: `
Sistem routing di Next.js sangat berbeda dengan React biasa. Jika pada React kita
menggunakan react-router-dom, di Next.js routing ditentukan oleh struktur folder.

Sebagai contoh, file app/blog/page.jsx otomatis akan bisa diakses melalui URL /blog.
Jika kita membuat folder [slug], maka Next.js akan mengenalinya sebagai dynamic route.

Pendekatan ini membuat proses development menjadi lebih cepat dan minim kesalahan,
karena tidak perlu lagi mengatur path secara manual.
`,
  },

  {
    id: 3,
    slug: 'server-components',
    title: 'Apa itu Server Components?',
    author: 'Muhammad Fauzi Al Bukhari',
    date: '22 Desember 2025',

    excerpt:
      'React Server Components merender UI di server.',

    content: `
Server Components adalah fitur terbaru di React dan Next.js yang memungkinkan
komponen dirender langsung di server.

Dengan Server Components, ukuran JavaScript yang dikirim ke browser menjadi lebih kecil,
sehingga performa aplikasi meningkat. Selain itu, data sensitif seperti API key dapat
tetap aman karena hanya diproses di server.

Fitur ini menjadikan Next.js sangat powerful untuk membangun aplikasi modern
yang cepat, aman, dan scalable.
`,
  },
];
