//# allFunctionsCalledOnLoad
import{s as e,v as t}from"#entry";var n=`---
title: Berapa Biaya Membuat Website untuk Bisnis? Kenali Komponennya
date: 2026-08-09
image: /og/biaya-website.png
excerpt: Domain, hosting, lisensi, jasa pembuatan, perawatan — bedakan biaya sekali bayar dan biaya berjalan, plus pertanyaan yang sebaiknya Anda ajukan sebelum meminta penawaran.
---

## Kenapa Sulit Menjawab "Berapa Harganya?"

"Buatkan website, berapa?" adalah pertanyaan yang jawabannya bisa dari ratusan ribu sampai ratusan juta rupiah — bukan karena vendor bermain harga, tapi karena permintaannya sendiri belum terdefinisi. Artikel ini membedah komponen biayanya supaya Anda bisa membandingkan penawaran dengan kepala dingin.

## Biaya Berjalan (Tahunan/Bulanan)

Ini yang paling sering terlupakan saat menghitung:

| Komponen | Kisaran | Catatan |
|---|---|---|
| Domain | ~Rp150–300rb/tahun | \`.com\` paling aman untuk kredibilitas |
| Hosting/server | Rp50rb–jutaan/bulan | Shared hosting ≠ VPS ≠ cloud managed; naik seiring trafik |
| Email bisnis | Rp0–50rb/user/bulan | Gratis sering berarti tanpa dukungan & reputasi kirim buruk |
| Sertifikat SSL | Sering termasuk hosting | Jangan bayar lebih kecuali butuh khusus |
| Lisensi tool/theme | Variatif | Hitung yang benar-benar dipakai proyek |
| Perawatan & update | ~10–20% biaya pembuatan/tahun | Backup, keamanan, perbaikan kecil |

Website "jadi" tanpa anggaran perawatan adalah bom waktu: WordPress tanpa update, sertifikat lupa diperpanjang, atau backup tidak pernah dicek adalah kasus yang paling sering kami temui.

## Biaya Sekali Bayar (Jasa Pembuatan)

Yang menentukan besarannya bukan jumlah halaman, tapi **kompleksitas logika**:

1. **Company profile / landing page** — paling ringan. Biayanya didominasi desain dan kopiriter, bukan teknis.
2. **Toko online** — bertambah karena manajemen produk, keranjang, pembayaran, dan pengiriman.
3. **Sistem internal (POS, HRIS, dashboard)** — bertambah karena aturan bisnis, peran pengguna, dan migrasi data lama.
4. **Aplikasi mobile + API** — bertambah karena dua platform dan siklus rilis.

Pembandingnya jujur: template/website builder murah karena Anda membayar produk yang sama ke ribuan orang; jasa kustom lebih mahal karena membayar solusi yang khusus untuk alur bisnis Anda. Keduanya sah — yang salah adalah memakai tool kustom untuk kebutuhan template, atau memaksa template melakukan hal yang bukan fungsinya.

## Pertanyaan yang Harus Diajukan ke Vendor

Sebelum menandatangani penawaran, pastikan ini terjawab tertulis:

- Apa yang **tidak** termasuk? (konten, foto, copywriting, domain, hosting, lisensi)
- Setelah serah terima, **siapa memegang** akses server, domain, dan kode sumber?
- Berapa lama garansi perbaikan bug, dan apa definisi "bug" vs "fitur baru"?
- Berapa biaya perubahan setelah live per jam atau per paket?
- Bagaimana estimasi biaya infrastruktur tahun ke-2 dan seterusnya?

Penawaran yang sehat menjawab semuanya di muka; yang kabur di bagian ini biasanya jadi tagihan mengejutkan di belakang.

## Mulai dari Kebutuhan, Bukan Anggaran

Urutan yang kami sarankan: tuliskan 3 hal yang harus bisa dilakukan website Anda (mis. "ditemukan di Google untuk kata kunci X", "pelanggan bisa pesan tanpa WhatsApp", "laporan stok harian otomatis") — lalu minta penawaran atas lingkup itu. Bandingkan penawaran berdasarkan lingkup yang sama, bukan angka totalnya.

Kalau Anda sudah punya daftarnya, halaman [harga & penawaran](/pricing) kami menjelaskan bagaimana estimasi disusun — dan [formulir kontak](/contact) terbuka untuk mendiskusikannya.
`,r=`---
title: Checklist Kesiapan Rilis Aplikasi: 12 Hal Sebelum Meluncur
date: 2026-09-13
image: /og/checklist-rilis-aplikasi.png
excerpt: Dari backup yang sudah diuji restore, monitoring error, sampai halaman kebijakan privasi — daftar periksa praktis sebelum aplikasi Anda dipakai pengguna sungguhan.
---

## Rilis Bukan Sekadar "Sudah Coding Selesai"

Selisih antara aplikasi yang selesai dibangun dan aplikasi yang siap dioperasikan sering diabaikan — sampai insiden pertama terjadi. Checklist ini kami pakai sendiri sebelum menyerahkan produk ke pengguna.

## Infrastruktur & Data

1. **Backup otomatis, dan restore-nya sudah diuji.** Backup yang tidak pernah dicoba dipulihkan belum terbukti backup. Lakukan sekali simulasi pemulihan penuh.
2. **Environment produksi terpisah** dari development/staging — kredensial, database, dan URL berbeda.
3. **Domain, DNS, dan sertifikat SSL** punya masa kedaluwarsa tercatat (dengan pengingat), dan aksesnya dipegang klien, bukan hanya vendor.
4. **Autoscaling minimal atau batas trafik diketahui** — tahu kapan harus panik lebih penting daripada pura-pura tahan beban.

## Keamanan

5. **Semua endpoint terautentikasi** — cek manual satu per satu dengan token kosong; bocor satu saja berarti bocor semua.
6. **Rate limiting** di endpoint sensitif: login, OTP, lupa password, upload.
7. **Tidak ada rahasia di kode frontend** — API key, password DB, dan webhook secret hanya di server.
8. **Log tidak mencatat data pribadi** (password, token, nomor kartu) — ini juga soal kepatuhan, bukan cuma kebersihan.

## Observabilitas

9. **Error tracking aktif** (mis. Sentry) dengan release version tercatat — supaya tahu apa yang rusak sebelum pengguna mengeluh.
10. **Health check + uptime monitoring** ke endpoint kritis, dengan notifikasi ke orang yang benar-benar memeriksa.

## Produk & Legal

11. **Halaman kebijakan privasi & syarat layanan** — wajib begitu ada data pengguna; Google Play dan App Store juga memeriksanya.
12. **Alur gagal terdefinisi**: apa yang pengguna lihat saat pembayaran gagal, koneksi putus, atau akun terkunci. Halaman error yang ramah adalah fitur, bukan hiasan.

## Yang Sering Tertunda Sampai Nanti

- **Data demo vs data asli** — bersihkan seed data sebelum live.
- **Saluran dukungan** — email/WhatsApp yang benar-benar ada orangnya, plus definisi jam tanggap.
- **Rencana rollback** — kalau rilis hari ini buruk, bagaimana kembali ke versi kemarin dalam hitungan menit, bukan jam?

## Kesimpulan

Dua belas poin di atas bukan formalitas: masing-masing mewakili insiden yang pernah terjadi pada produk yang "sudah jadi". Kalau Anda sedang bersiap rilis dan ingin tinjauan independen atas kesiapan ini, [hubungi kami](/contact) — kami juga memasukkannya ke tahap [proses serah terima](/services).
`,i=`---
title: Desain UI/UX yang Meningkatkan Konversi Bisnis
date: 2026-05-03
image: /og/desain-ui-ux.png
excerpt: Desain yang baik bukan hanya soal estetika. Pelajari prinsip desain UI/UX yang terbukti meningkatkan konversi dan retensi pengguna.
---

## Desain sebagai Investasi Bisnis

Banyak pemilik bisnis menganggap desain sebagai "biaya tambahan". Padahal, desain UI/UX yang baik adalah **investasi** yang memberikan ROI nyata — setiap $1 yang diinvestasikan dalam UX menghasilkan return hingga $100 (Forbes).

## Prinsip Dasar Desain untuk Konversi

### 1. Hierarki Visual yang Jelas

Atur elemen berdasarkan prioritas. Gunakan ukuran, warna, dan posisi untuk memandu mata pengguna ke Call-to-Action utama. Pengguna harus langsung tahu apa yang harus mereka lakukan saat pertama kali melihat halaman.

### 2. Konsistensi

Konsistensi dalam tata letak, warna, tipografi, dan interaksi membuat pengguna merasa familiar. Ini mengurangi beban kognitif dan mempercepat pengambilan keputusan.

### 3. Loading State yang Baik

Tidak ada yang lebih buruk dari pengguna yang menekan tombol dan tidak tahu apa yang terjadi. Tampilkan loading state, progress bar, atau skeleton screen untuk memberi umpan balik instan.

### 4. Mobile-First

Dengan lebih dari 60% trafik web berasal dari perangkat mobile, desain yang dioptimalkan untuk layar kecil bukan lagi opsional. Mulailah desain dari ukuran layar terkecil, kemudian tingkatkan.

## Kesimpulan

Desain UI/UX yang baik adalah perpaduan antara estetika dan fungsionalitas. Fokus pada kebutuhan pengguna, kurangi friksi, dan ukur setiap perubahan dengan data. Di TIMA Codecraft, kami menerapkan prinsip-prinsip ini di setiap proyek untuk memastikan hasil yang optimal bagi klien.
`,a=`---
title: How Much Does a Business Website Cost? Understanding the Components
date: 2026-08-09
image: /og/biaya-website.png
excerpt: Domain, hosting, licenses, build services, maintenance — separate one-time costs from ongoing costs, plus the questions you should ask before requesting a quote.
---

## Why Is "How Much Does It Cost?" So Hard to Answer?

"Build me a website, how much?" is a question whose answer can range from a few hundred thousand to hundreds of millions of rupiah — not because vendors are playing with prices, but because the request itself is undefined. This article breaks down the cost components so you can compare quotes with a clear head.

## Ongoing Costs (Yearly/Monthly)

This is what is most often forgotten when calculating:

| Component | Range | Notes |
|---|---|---|
| Domain | ~IDR 150–300k/year | \`.com\` is safest for credibility |
| Hosting/server | IDR 50k–millions/month | Shared hosting ≠ VPS ≠ managed cloud; rises with traffic |
| Business email | IDR 0–50k/user/month | Free often means no support and poor sending reputation |
| SSL certificate | Often included with hosting | Do not pay extra unless you need something special |
| Tool/theme licenses | Varies | Count only what the project actually uses |
| Maintenance & updates | ~10–20% of build cost/year | Backups, security, minor fixes |

A "finished" website without a maintenance budget is a time bomb: WordPress without updates, a certificate someone forgot to renew, or backups that were never checked are the cases we encounter most often.

## One-Time Costs (Build Services)

What determines the cost is not the number of pages, but the **complexity of the logic**:

1. **Company profile / landing page** — the lightest. The cost is dominated by design and copywriting, not technical work.
2. **Online store** — grows because of product management, cart, payments, and shipping.
3. **Internal systems (POS, HRIS, dashboard)** — grows because of business rules, user roles, and migration of legacy data.
4. **Mobile app + API** — grows because of two platforms and the release cycle.

An honest comparison: templates/website builders are cheap because you are paying for the same product sold to thousands of people; custom services cost more because you are paying for a solution specific to your business flow. Both are valid — what is wrong is using a custom tool for a template need, or forcing a template to do something it was not designed for.

## Questions You Must Ask the Vendor

Before signing a quote, make sure these are answered in writing:

- What is **not** included? (content, photos, copywriting, domain, hosting, licenses)
- After handover, **who holds** access to the server, domain, and source code?
- How long is the bug-fix warranty, and what is the definition of a "bug" vs a "new feature"?
- What is the cost of changes after launch per hour or per package?
- What is the estimated infrastructure cost for year 2 and beyond?

A healthy quote answers all of this upfront; one that is vague in these areas usually becomes a surprise bill later.

## Start from Needs, Not Budget

The order we recommend: write down 3 things your website must be able to do (e.g. "be found on Google for keyword X", "customers can order without WhatsApp", "automatic daily stock reports") — then ask for a quote based on that scope. Compare quotes based on the same scope, not on the total number.

If you already have the list, our [pricing & quotes page](/en/pricing) explains how estimates are structured — and the [contact form](/en/contact) is open for discussing it.
`,o=`---
title: App Release Readiness Checklist: 12 Things Before You Launch
date: 2026-09-13
image: /og/checklist-rilis-aplikasi.png
excerpt: From backups that have been restore-tested to error monitoring and a privacy policy page — a practical checklist before real users start using your app.
---

## Releasing Is Not Just "The Coding Is Done"

The gap between an app that is finished being built and an app that is ready to operate is often ignored — until the first incident happens. We use this checklist ourselves before handing a product over to users.

## Infrastructure & Data

1. **Automatic backups, and restores have been tested.** A backup that has never been restored is not a proven backup. Do one full recovery simulation.
2. **A production environment separate** from development/staging — different credentials, database, and URLs.
3. **Domain, DNS, and SSL certificate** have recorded expiry dates (with reminders), and access is held by the client, not only the vendor.
4. **At least basic autoscaling or a known traffic limit** — knowing when to panic is more important than pretending you can handle any load.

## Security

5. **All endpoints are authenticated** — check them manually one by one with an empty token; one leak means everything leaks.
6. **Rate limiting** on sensitive endpoints: login, OTP, forgot password, upload.
7. **No secrets in frontend code** — API keys, database passwords, and webhook secrets belong only on the server.
8. **Logs do not record personal data** (passwords, tokens, card numbers) — this is also about compliance, not just cleanliness.

## Observability

9. **Error tracking is active** (e.g. Sentry) with the release version recorded — so you know what broke before users complain.
10. **Health checks + uptime monitoring** on critical endpoints, with notifications to the people who actually check them.

## Product & Legal

11. **Privacy policy & terms of service pages** — mandatory as soon as user data exists; Google Play and the App Store check them too.
12. **Failure flows are defined**: what the user sees when a payment fails, the connection drops, or an account is locked. A friendly error page is a feature, not decoration.

## What Often Gets Postponed Until Later

- **Demo data vs real data** — clean seed data before going live.
- **Support channels** — an email/WhatsApp that actually has a person behind it, plus defined response hours.
- **Rollback plan** — if today's release is bad, how do you return to yesterday's version in minutes, not hours?

## Conclusion

The twelve points above are not a formality: each represents an incident that has happened to a product that was "already done". If you are preparing to release and want an independent review of this readiness, [contact us](/en/contact) — we also include it in the [handover process](/en/services).
`,s=`---
title: UI/UX Design That Increases Business Conversion
date: 2026-05-03
image: /og/desain-ui-ux.png
excerpt: Good design is not just about aesthetics. Learn UI/UX design principles proven to increase conversion and user retention.
---

## Design as a Business Investment

Many business owners see design as an "extra cost". In fact, good UI/UX design is an **investment** that delivers real ROI — every $1 invested in UX returns up to $100 (Forbes).

## Core Design Principles for Conversion

### 1. Clear Visual Hierarchy

Arrange elements by priority. Use size, color, and position to guide the user's eye to the main Call-to-Action. Users should immediately know what to do when they first see the page.

### 2. Consistency

Consistency in layout, color, typography, and interaction makes users feel familiar. This reduces cognitive load and speeds up decision-making.

### 3. Good Loading States

Nothing is worse than a user pressing a button and not knowing what is happening. Show loading states, progress bars, or skeleton screens to provide instant feedback.

### 4. Mobile-First

With more than 60% of web traffic coming from mobile devices, design optimized for small screens is no longer optional. Start designing from the smallest screen size, then scale up.

## Conclusion

Good UI/UX design is a blend of aesthetics and functionality. Focus on user needs, reduce friction, and measure every change with data. At TIMA Codecraft, we apply these principles in every project to ensure optimal results for our clients.
`,c=`---
title: Choosing a Software House in Yogyakarta: 7 Things to Check Before Starting a Project
date: 2026-12-23
image: /og/memilih-software-house-yogyakarta.png
excerpt: A practical guide to choosing a software house in Yogyakarta — from clear scope and code ownership to comparing quotes before the project begins.
---

## Why Location Still Matters, but Is Not the Only Factor

Many businesses in Yogyakarta and the surrounding region choose a local software house because communication feels closer, discussions can happen in person, and understanding of the local market context is often stronger. Those are real advantages. However, proximity alone does not guarantee a smooth project.

What determines the outcome is still **clarity of scope, working process, and written agreements**. Before choosing a partner for web, mobile, or UI/UX development, use these seven questions as a checklist.

## 1. Is the business problem clearly defined?

A good software house does not immediately offer a list of features. They first ask: which process do you want to improve, who are the users, and how will success be measured?

For example, "I need a point-of-sale app" is not specific enough. Is the goal to reduce stock discrepancies, speed up daily reports, or connect several branches? The answers affect architecture, timeline, and cost.

## 2. Are the scope and exclusions written in detail?

A healthy quote explains what will be built and what is **not** included. Check whether domain, hosting, third-party licenses, content, testing on specific devices, and payment transaction fees are mentioned.

If two vendors give different prices, compare them using the same scope — not just the total number. Exclusions missing from a quote often appear as additional costs in the middle of the project.

## 3. Who owns the code, assets, and access after the project ends?

This is the most important long-term question. Make sure from the start that:

- Source code and assets are handed over to you after final payment.
- Access to the domain, server, repository, and third-party service accounts is held by you.
- There is no one-sided dependency on the vendor's accounts or infrastructure.

Clear ownership gives you the freedom to continue development, run a security review, or move to another partner if needed.

## 4. How are estimates and scope changes handled?

Ask how the estimate is prepared. Is it based on the number of pages, complexity of logic, user roles, or integrations? Also ask how changes after the project starts are priced and approved.

At TIMA Codecraft, we provide an [estimate calculator](/en/pricing#kalkulator) to give an initial picture of cost and duration. That estimate is indicative; the final quote is prepared after a discovery session and a written proposal. You can also read our [pricing and quotes page](/en/pricing) to understand what is included and what is billed separately.

## 5. Does the showcased work have transparent status labels?

A portfolio is evidence for consideration, not just a gallery. Check whether each project is labeled honestly — open source, demo, project, or concept — and whether the demo or repository links actually work.

You can see examples in our [portfolio](/en/portfolio). We deliberately label each project's status openly so you can judge how relevant the work is to your business needs.

## 6. How are communication cadence and milestones agreed?

Software projects rarely move in a perfectly straight line. That is why agreeing on communication cadence matters: who the main contact person is, how often progress is reviewed, and what counts as a milestone.

Good milestones have verifiable outputs — for example, a clickable prototype, a core flow running on staging, or a build ready for testing. Avoid an agreement that only says "everything is delivered at the end" without review points.

## 7. Are security, maintenance, and ongoing costs discussed?

A live application still needs care: dependency updates, error monitoring, backups, and bug handling. Ask how post-release support is provided, whether there is a warranty period, and which cost components will recur monthly or yearly.

For projects handling sensitive data, also ask about basic security practices: user access rights, credential storage, activity logging, and data recovery procedures.

## How to Compare Quotes Fairly

Once you have several quotes, compare them using the same columns:

1. Scope and features included.
2. Items billed separately.
3. Estimated duration and milestones.
4. Code and access ownership.
5. Post-release support and warranty.
6. Assumptions used by the vendor.

The cheapest quote is not always the most economical if its scope is narrower. Conversely, a more expensive quote needs to explain its added value concretely.

## Next Steps

If you are preparing a digital project, start by writing down the three outcomes that matter most. Then compare partners based on process clarity and scope transparency.

TIMA Codecraft is based in Sleman, D.I. Yogyakarta, and works on web development, mobile apps, UI/UX, SaaS, and payment integration. You can explore [our services](/en/services), try the [estimate calculator](/en/pricing#kalkulator), or [contact us](/en/contact) to start a conversation.
`,l=`---
title: Choosing a Tech Stack for Digital Products: Web, Mobile, or Both
date: 2026-06-28
image: /og/memilih-tech-stack.png
excerpt: Nuxt, Laravel, Flutter, or WordPress? An honest guide to choosing technology based on business needs, budget, and long-term plans — not trends.
---

## There Is No Best Stack, Only the Best Fit

The question "what technology will you use?" almost always comes up at the start of a project discussion. The answer is not determined by trends, but by three things: **who the users are, how the product will be maintained, and how big your team's budget is**.

## Start from the Shape of the Product

### Content & Presentation (Company Profile Website, Landing Page)

If the goal is information and SEO, what matters is fast loading and being easy for Google to read. Sensible options:

- **Static/modern (Nuxt, Astro, etc.)** — excellent performance, flexible, requires a developer for major changes.
- **CMS (WordPress)** — clients can easily edit content themselves, broad plugin ecosystem, but requires discipline to maintain security and performance.

The rule of thumb: if content is often changed by a non-technical team, a CMS is often more economical long term. If performance and differentiation are the priority, a modern stack fits better.

### Operational Systems (Dashboard, POS, HRIS, SaaS)

Here complex business logic and data are the core. A common and proven pattern:

- **Backend API + separate frontend** (e.g. Laravel + Vue/Nuxt) — clear responsibilities, easy to test, and a mobile frontend can use the same API.
- A relational database (PostgreSQL/MySQL) for transactional data — structure, relationships, and integrity are already solved.

Be careful choosing an "instant admin framework" for a core system: fast at the start, often expensive when customized.

### Mobile Apps

- **Flutter / React Native (cross-platform)** — one codebase for Android & iOS; the most realistic choice for small teams and limited budgets.
- **Native (Kotlin/Swift)** — only if you truly need deeper performance or system integration.

For most business apps (attendance, booking, catalog), cross-platform is more than enough.

## Three Deciding Questions

1. **Who maintains it for the next 2–3 years?** Choose a stack the team that will own the project is comfortable with — not the most popular one on Twitter.
2. **Will this product have a mobile app?** If yes, designing the backend as an API from the start saves significant work later.
3. **How often will it change?** Products still being validated should be built with low change costs: a tidy monolith is better than premature microservices.

## What Is Often Forgotten

- **Infrastructure costs.** Cloud, transactional email, and domains are ongoing expenses — ask for estimates before deciding on architecture.
- **Vendor sustainability.** Building on a particular no-code platform can make a product impossible to move. Make sure you hold the code and data.
- **Documentation & handover.** Any stack fails if there is no clear documentation of flows and access when the project is handed over.

## Conclusion

Choose based on the shape of the product, not the trend: content → a fast website or CMS; systems → API + frontend; mobile → cross-platform unless there is a strong reason. If you are still weighing a specific case, [tell us what you need](/en/contact) — a good stack recommendation can always justify its reasoning.
`,u=`---
title: Why SMEs Need a Professional Website (and Not Just Social Media)
date: 2026-06-07
image: /og/website-umkm.png
excerpt: Social media matters, but it is not yours. Learn why a professional website is the digital foundation for SMEs that want to grow and be found on Google.
---

## Social Media Is Not an Asset, It Is Rented Land

Instagram, TikTok, or WhatsApp Business accounts are quick to set up. But there is one fundamental problem: **the platform is not yours**. Algorithm changes, account restrictions, or deactivation can erase access to customers you have built over years overnight.

A website is the opposite. You fully control the domain and the content — no algorithm can hide your page from customers who are searching for it.

## Three Functions of a Website for SMEs

### 1. Being Found When Searched (SEO)

People who want to buy tend to search on Google, not scroll social media. When you type "catering services Yogyakarta" or "batik wholesale Pekalongan", what appears is websites — not an Instagram feed. A website gives you that opportunity; a social media profile almost never appears in non-platform search results.

### 2. Building Credibility

Serious prospective customers often check "does this business have a clear digital address?" A website with complete information — services, pricing, contact, privacy policy — signals professionalism that social media accounts alone struggle to achieve.

### 3. A Measurable Data Hub

On your website you can see who arrives, from where, which pages attract interest, and how many contact you through the form. On social media, the data belongs to the platform and is very limited.

## But Still Combine It with Social Media

Our advice is not "delete social media". A healthy division of roles:

- **Social media** to build awareness and daily interaction.
- **Website** as the final destination: catalog, offers, contact form, and complete information.

Link both — social media bios point to the website, and the website has buttons to your social channels.

## What Kind of Website Do SMEs Need?

It does not have to be complicated. To start, it is enough to have:

1. A clear profile & services page (who you are, what you offer).
2. Easy contact (WhatsApp, form, address).
3. A few content pages that answer customer questions — these are what start bringing traffic from Google.
4. Good loading speed and a tidy appearance on phones — most SME customers open links from their phones.

That is the scope of the [company profile and landing page services](/en/services) we usually build for SMEs — and the reason we place reasonable entry package prices on the [pricing page](/en/pricing).

## Conclusion

Social media rents you land; a website owns it. For SMEs that want to survive beyond one trend, both matter — but the foundation should be on your own property.
`,d=`---
title: Getting to Know Vue 3 — A Modern Framework for Web Development
date: 2026-05-17
image: /og/mengenal-vue-3.png
excerpt: Vue 3 arrives with the Composition API, faster performance, and better TypeScript support. Here is why we choose Vue 3 for client projects.
---

## What Is Vue 3?

Vue 3 is the latest version of the progressive JavaScript framework Vue.js. Released with fundamental changes to its internal architecture, Vue 3 offers faster performance, a smaller bundle size, and a more flexible API.

## Composition API

One of Vue 3's flagship features is the **Composition API**. Unlike the Options API, which separates code by type (data, methods, computed), the Composition API lets us group logic by feature.

\`\`\`vue
<script setup>
import { ref, onMounted } from 'vue'

const count = ref(0)

onMounted(() => {
  console.log('Component has mounted!')
})
<\/script>
\`\`\`

## Faster Performance

Vue 3 uses a **Proxy-based reactivity system** that is faster than Object.defineProperty in Vue 2. As a result, rendering and reactivity run far more efficiently.

## Why We Choose Vue 3

At TIMA Codecraft, we choose Vue 3 for client projects because:

1. **Lightweight** — minimal bundle size, suitable for high-performance applications
2. **Flexible** — can be used for simple SPAs up to complex applications
3. **Mature ecosystem** — Vue Router, Pinia, Vite — all integrate well
4. **TypeScript support** — a better developer experience with type safety

In short, Vue 3 is the right choice for building modern web applications that are fast, scalable, and easy to maintain.
`,f=`---
title: 5 Ways to Optimize Website Speed for SEO & Conversion
date: 2026-05-10
image: /og/optimalisasi-kecepatan.png
excerpt: Website speed affects SEO ranking and conversion rates. Learn 5 practical ways to optimize your website's performance.
---

## Why Does Website Speed Matter?

Google has made **Core Web Vitals** a ranking factor since 2021. A slow website not only loses position in search results but also loses visitors — 53% of users will leave a website that takes more than 3 seconds to load.

## 1. Image Optimization

Images are the biggest cause of slow websites. Use modern formats such as **WebP** or **AVIF**, which offer equivalent quality at a much smaller file size than JPEG or PNG.

## 2. Use Lazy Loading

Apply lazy loading to images and iframes so that content below the fold is not loaded until the user scrolls to that section.

\`\`\`html
<img src="hero.webp" loading="lazy" alt="Hero Image" />
\`\`\`

## 3. Minimize CSS & JavaScript

Bundling and minifying CSS/JavaScript code automatically reduces the number of HTTP requests. Tools like Vite and Webpack provide this feature out of the box.

## 4. Take Advantage of Browser Caching

With proper caching, returning visitors do not need to re-download static assets. Set the \`Cache-Control\` header for assets that rarely change.

## 5. Choose the Right Hosting

Hosting with a CDN (Content Delivery Network) distributes website content to servers in various geographic locations, reducing latency for users around the world.

By applying these five steps, you can significantly improve your website's performance score — and ultimately increase user satisfaction and business conversion.
`,p=`---
title: Payment Gateway Integration Guide for Apps in Indonesia
date: 2026-07-19
image: /og/payment-gateway.png
excerpt: Bank VAs, e-wallets, QRIS, and cards — how to choose and integrate a payment gateway (Midtrans/Xendit) with secure webhook flows and correct reconciliation.
---

## What Problem Does a Payment Gateway Solve

Without a gateway, you would have to build integrations with every bank and digital wallet provider yourself — contracts, certificates, and per-channel maintenance. A gateway like **Midtrans** or **Xendit** compresses all of that into one API: customers are free to choose a payment method, and your app only needs to respond to the payment status.

## Payment Channels That Matter in Indonesia

- **Virtual Account (VA)** — the most dominant for e-commerce and B2B SaaS; fixed amount, automatic confirmation, flat and cheap per-transaction fees.
- **QRIS** — strong for mobile customers and offline-to-online transactions; scan from any bank/e-wallet app.
- **Digital wallets** (GoPay, OVO, ShopeePay, DANA) — important if your customer base buys retail through their phones.
- **Credit cards** — needed for B2B SaaS and large transaction values; chargeback risk and higher percentage fees.
- **Physical outlets** (Alfamart, Indomaret) — relevant when your customers do not yet have a bank account.

Rule of thumb: start with 2–3 channels that your target market actually uses. Every channel adds cost, testing flow, and reporting complexity.

## The Common Mistake: Trusting the Frontend Response

This is the most common and most dangerous mistake. When a customer presses "Pay", the browser says "success" — but **the only trustworthy source is the notification from the gateway server**, not the frontend callback.

The correct flow:

1. The app creates a transaction with the gateway (server-side) and stores its ID.
2. The customer completes payment on the gateway's page/overlay.
3. The gateway sends a **webhook** to your server: "transaction X status paid".
4. The server verifies the webhook's security signature (signature/HMAC), matches the amount, and only then marks the order as paid.
5. The frontend only displays the status requested from your server — not from the browser response.

Without steps 3–4, an order could be "paid" by replaying the success page.

## Reconciliation and Pending Statuses

Some channels (especially manual transfers and outlets) have delayed confirmation. Therefore:

- Store transaction status as a **state machine** (\`pending → paid / expired / failed / refunded\`), not a \`is_paid\` boolean.
- Run a daily match between orders in your database and the gateway's settlement report — small discrepancies not found this week become hard to trace next month.
- Prepare refund flows and revoke access/fulfillment when the status changes to refunded.

## Test Before Production

All gateways provide a sandbox mode. At minimum, test these scenarios before going live:

- A fully successful payment (until the webhook arrives).
- An expired transaction.
- A webhook sent twice (must be idempotent — the status must not change twice).
- A webhook with a mismatched amount (must be rejected).

## Costs to Assume

Each provider's fee structure differs (flat per VA, percentage per card, QRIS MDR). The exact numbers change, so check the latest rate tables on the official Midtrans/Xendit sites and put them into the [project cost estimate](/en/pricing) — do not copy numbers from any article, including this one.

## Conclusion

Payment integration is 20% API hookup, 80% status discipline: verified webhooks as the single source of truth, a clear state machine, and routine reconciliation. If you need the implementation, we cover it in our [Payment Integration service](/en/services#payment-integration).
`,m=`---
title: Technical SEO for a New Website: An Often-Missed Checklist
date: 2026-10-04
image: /og/seo-teknis-website.png
excerpt: Heading structure, canonicals, sitemaps, metadata, structured data, and Search Console — the technical steps that determine whether your new website can be found.
---

## SEO Is Not Just a Meta Description

Many new websites "already have a meta description" and are then considered SEO-friendly. In fact, the foundation is the technical work that lets crawlers read, understand, and trust your site's structure. This is the checklist we apply from day one of a website launch.

## Page Foundations

1. **One \`<h1>\` per page**, with subsequent headings nested in order (\`h2\` → \`h3\`) without skipping levels. Google uses this structure to understand the page's topic.
2. **A unique title tag per page** (±50–60 characters) and **descriptions written for humans**, not an empty template duplicated across 30 pages.
3. **Clean and stable URLs** — \`/blog/payment-gateway\` is better than \`/?p=123\`. If a URL changes, create a 301 redirect; do not leave a 404.
4. **A canonical link** on every page to prevent duplicate content (e.g. versions with tracking parameters) from splitting ranking signals.

## Site Foundations

5. **An accurate sitemap.xml** registered in Google Search Console. A sitemap is not a guarantee of indexing, but without one you are throwing away the opportunity.
6. **A robots.txt** that does not block important assets (CSS/JS) and does not accidentally block the entire site — a classic case of staging being published too.
7. **HTTPS enabled** with a redirect from HTTP — a basic ranking signal for a long time now.
8. **Genuinely mobile-friendly**: the same content, no horizontal scroll, large enough touch targets. Google indexes the mobile version of your site, not the desktop version.

## Content Machines Can Understand

9. **Structured data (JSON-LD)** appropriate to the page type: \`Organization\` for a company profile, \`Article\` for a blog, \`BreadcrumbList\` for navigation. This improves how pages appear in search results.
10. **Sensible internal links** — new articles point to related service pages, service pages link back. A "networked" site is easier to crawl and its topics are clearer.
11. **Images with descriptive \`alt\` text and meaningful file names.** \`hero.webp\` gives no signal; \`multi-branch-pos-dashboard.webp\` gives context.

## What to Do After Launch

12. **Search Console is not decoration.** Monitor which pages appear, which keywords bring traffic, and indexing errors — it is the only direct data from Google's side.
13. **Core Web Vitals** (LCP, CLS, INP) measured regularly. Performance work is SEO work with measurable results.
14. **Consistency matters more than tricks.** A new website usually needs several months before organic traffic moves; major changes every week actually confuse the evaluation.

## Conclusion

Technical SEO is work done early and cheaply: heading structure, canonicals, sitemaps, metadata, and JSON-LD are finished during the build, not patched a year later. The rest is content that answers readers' questions — and that cannot be automated.

We apply this entire checklist on every [web development](/en/services#web-development) project — if your website is already running but feels "invisible" on Google, a [free discussion](/en/contact) can be a good starting point.
`,h=`---
title: SiDesa — Digital Transformation of Modern Village Governance and Public Services
date: 2026-10-14
image: /og/sidesa.png
excerpt: How SiDesa helps village governments digitize resident administration, speed up citizen document services, and realize inclusive public transparency.
---

## Digital Transformation from the Ground Up

Villages are the foundation of public services in Indonesia. From processing resident documents and referral letters to recording social assistance, most people's first interaction with bureaucracy begins at the village office.

Yet in many areas, village administration still faces classic obstacles:
- **Physical archives that are vulnerable to damage or loss**: resident files pile up in cabinets and are hard to find again when needed.
- **Time-consuming document creation**: citizens must wait in long queues because village staff compose letter formats manually, one by one.
- **Demographic data that is not yet real-time**: changes in resident status such as births, deaths, or domicile moves are often updated late.

To answer these needs, **SiDesa (Village Information System)** is here as a software solution designed specifically to modernize village governance and public services.

---

## What Is SiDesa?

**SiDesa** is a web-based village information system platform that unites resident management, document automation, and a public transparency portal into one integrated ecosystem.

With a clean interface that is easy even for village operators to use, SiDesa bridges the needs of village officials to work faster, more accurately, and transparently.

---

## SiDesa's Key Features

Here are the main capabilities offered by the SiDesa platform:

### 1. Integrated Resident Management
Resident data recording based on National ID Number (NIK) and Family Card Number (KK). The system provides automatic demographic filters (by age, occupation, education level, down to social assistance recipient status), simplifying reporting to the sub-district and social services levels.

### 2. Instant Digital Letter Generator
Village officials no longer need to retype applicant data manually. Simply select the resident's name and the requested letter type (such as Business Certificate, Domicile, Police Record, or Referral Letter), and the system automatically fills in identity data precisely and prepares it for printing complete with a QR code verifying the document's validity.

### 3. Public Portal and Budget Transparency
SiDesa includes a mobile-friendly public village landing page module. Residents can access transparency information on village budget usage, read activity agendas, important announcements, and even a showcase promoting local village SMEs.

### 4. Security and Role-Based Access Control (RBAC)
The system protects sensitive data with a clear division of roles among Service Operators, Village Secretary, and Village Head for tiered document approval.

---

## A Modern and Reliable Technology Stack

In building SiDesa, our team prioritized performance, long-term reliability, and ease of deployment:

- **Backend**: **Laravel (PHP)** — a robust framework with a secure, stable MVC architecture and a mature ORM ecosystem.
- **Frontend**: **Vue.js & Tailwind CSS** — delivers a responsive, interactive user interface without slow page reloads, and stays light on rural internet connections.
- **Database**: **MySQL / MariaDB** — manages large-scale resident data relationships with optimized query indexes.

\`\`\`bash
# Light and flexible to deploy both on a local server (on-premise)
# at the village office and on modern cloud hosting
\`\`\`

---

## Real Impact for Village Services

Digitalization through SiDesa delivers measurable impact for village bureaucratic efficiency:

1. **Up to 80% Service Time Efficiency** — The referral letter issuance process that usually takes a dozen minutes is now completed in only 1–2 minutes.
2. **Single Source of Data Accuracy** — Eliminates the risk of duplicate resident data or mistyped identification numbers.
3. **Increasing Public Trust** — Village public transparency opens active citizen involvement in accountable village development.

---

## Open-Source Project & Live Demo Access

We believe that accelerating public digitalization will grow far faster through openness and community collaboration. Therefore, **SiDesa is intentionally built and released as open-source software** so it can be studied, used, and developed together by software developers, digital village activists, and academics across Indonesia.

You can explore the application directly or contribute to its codebase:

- **🌐 SiDesa Live Demo**: [sidesa.timacodecraft.com](https://sidesa.timacodecraft.com)
  *Try the public village information portal interface and the resident administration service dashboard directly.*
- **💻 Development Repository (GitHub)**: [github.com/TIMA-codecraft/sidesa](https://github.com/TIMA-codecraft/sidesa)
  *View the source code, report issues, discuss features, or submit a pull request to collaborate with us.*

### Need Installation & Implementation Help?

For village government officials, community organizers, or institutions that want to implement SiDesa but need **technical support** — from server hosting setup and village domain configuration (.desa.id), initial resident data migration, letter format customization, to operator training — you can contact the **TIMA Codecraft** team directly.

We are ready to help with deployment and system customization so SiDesa can run optimally and securely in your village:

- **WhatsApp**: [0851-5844-8900](https://wa.me/6285158448900)
- **Email**: [timacodecraft@gmail.com](mailto:timacodecraft@gmail.com)
- **Consultation Form**: Visit the [Contact Us](/en/contact) page

---

## Conclusion

Village modernization is no longer just talk; it is an urgent need to realize fast, inclusive, and bureaucracy-free public services. Through the **SiDesa** platform, we at TIMA Codecraft are committed to continuing to deliver technology that provides real benefits for society.

If you are interested in collaborating, need installation, or want to build other custom system solutions, do not hesitate to discuss it with our team.
`,g=`---
title: Memilih Software House di Yogyakarta: 7 Hal yang Perlu Dicek Sebelum Memulai Proyek
date: 2026-12-23
image: /og/memilih-software-house-yogyakarta.png
excerpt: Panduan praktis memilih software house di Yogyakarta — dari kejelasan ruang lingkup, kepemilikan kode, sampai cara membandingkan penawaran sebelum proyek dimulai.
---

## Kenapa Lokasi Masih Relevan, tapi Bukan Satu-satunya Faktor

Banyak bisnis di Yogyakarta dan sekitarnya memilih software house lokal karena komunikasi terasa lebih dekat, diskusi bisa dilakukan langsung, dan pemahaman konteks pasar lokal biasanya lebih kuat. Itu nilai plus yang nyata. Namun kedekatan lokasi tidak otomatis menjamin proyek berjalan lancar.

Yang menentukan hasil akhir tetap **kejelasan ruang lingkup, proses kerja, dan kesepakatan tertulis**. Sebelum memilih mitra pengembangan web, mobile, atau UI/UX, gunakan tujuh pertanyaan berikut sebagai daftar periksa.

## 1. Apakah masalah bisnisnya sudah dirumuskan dengan jelas?

Software house yang baik tidak langsung menawarkan daftar fitur. Mereka bertanya lebih dulu: proses apa yang ingin diperbaiki, siapa penggunanya, dan bagaimana keberhasilan diukur.

Contohnya, "butuh aplikasi kasir" belum cukup jelas. Apakah tujuannya mengurangi selisih stok, mempercepat laporan harian, atau menggabungkan beberapa cabang? Jawaban atas pertanyaan ini akan memengaruhi arsitektur, durasi, dan biaya.

## 2. Apakah ruang lingkup dan pengecualian ditulis dengan rinci?

Penawaran yang sehat menjelaskan apa yang dikerjakan sekaligus apa yang **tidak** termasuk. Perhatikan apakah domain, hosting, lisensi pihak ketiga, konten, pengujian perangkat tertentu, dan biaya transaksi pembayaran sudah disebutkan.

Jika dua vendor memberi harga berbeda, bandingkan berdasarkan ruang lingkup yang sama — bukan hanya angka totalnya. Daftar pengecualian yang hilang dari penawaran biasanya muncul sebagai biaya tambahan di tengah proyek.

## 3. Siapa yang memiliki kode, aset, dan akses setelah proyek selesai?

Ini pertanyaan paling penting untuk jangka panjang. Pastikan sejak awal bahwa:

- Kode sumber dan aset diserahkan kepada Anda setelah pelunasan.
- Akses domain, server, repositori, dan akun layanan pihak ketiga dipegang oleh Anda.
- Tidak ada ketergantungan sepihak pada akun atau infrastruktur milik vendor.

Kepemilikan yang jelas membuat Anda bebas melakukan pengembangan lanjutan, evaluasi keamanan, atau berpindah mitra jika diperlukan.

## 4. Bagaimana estimasi biaya dan perubahan ruang lingkup ditangani?

Minta penjelasan cara estimasi disusun. Apakah berdasarkan jumlah halaman, kompleksitas logika, peran pengguna, atau integrasi? Tanyakan juga bagaimana perubahan setelah proyek berjalan dihitung dan disetujui.

Di TIMA Codecraft, kami menyediakan [kalkulator estimasi](/pricing#kalkulator) untuk memberi gambaran awal biaya dan durasi. Estimasi tersebut bersifat indikatif; penawaran final tetap disusun setelah sesi discovery dan proposal tertulis. Anda juga bisa membaca [halaman harga dan penawaran](/pricing) untuk memahami cakupan yang termasuk dan yang dihitung terpisah.

## 5. Apakah karya yang ditampilkan punya status yang transparan?

Portofolio adalah bahan pertimbangan, bukan sekadar galeri. Perhatikan apakah setiap proyek diberi label yang jujur — open source, demo, proyek, atau konsep — dan apakah tautan demo atau repositori benar-benar bisa diakses.

Anda dapat melihat contohnya di [portofolio kami](/portfolio). Kami sengaja menandai status setiap proyek secara terbuka agar Anda bisa menilai sendiri relevansi karya tersebut dengan kebutuhan bisnis.

## 6. Bagaimana ritme komunikasi dan milestone disepakati?

Proyek perangkat lunak jarang berjalan benar-benar lurus. Karena itu, kesepakatan tentang ritme komunikasi penting: siapa contact person utama, seberapa sering progres ditinjau, dan apa saja yang menjadi milestone.

Milestone yang baik punya hasil yang bisa diperiksa — misalnya prototipe yang bisa diklik, alur utama yang sudah berjalan di staging, atau build yang siap diuji. Hindari kesepakatan yang hanya berupa "selesai semua di akhir" tanpa titik evaluasi.

## 7. Apakah keamanan, maintenance, dan biaya berjalan sudah dibicarakan?

Aplikasi yang sudah live tetap membutuhkan perawatan: pembaruan dependensi, pemantauan error, backup, dan penanganan bug. Tanyakan bagaimana dukungan pasca-rilis diberikan, apakah ada masa garansi, dan komponen biaya apa yang akan berjalan setiap bulan atau setiap tahun.

Untuk proyek yang menangani data sensitif, tanyakan pula praktik keamanan dasar: hak akses pengguna, penyimpanan kredensial, pencatatan aktivitas, dan prosedur pemulihan data.

## Cara Membandingkan Penawaran dengan Adil

Setelah mendapatkan beberapa penawaran, susun perbandingan dalam kolom yang sama:

1. Ruang lingkup dan fitur yang termasuk.
2. Hal yang dihitung terpisah.
3. Estimasi durasi dan milestone.
4. Kepemilikan kode dan akses.
5. Dukungan pasca-rilis serta garansi.
6. Asumsi yang dipakai vendor.

Vendor yang penawarannya paling murah belum tentu paling hemat jika ruang lingkupnya lebih sempit. Sebaliknya, penawaran yang lebih mahal perlu menjelaskan nilai tambahnya dengan konkret.

## Langkah Berikutnya

Jika Anda sedang menyiapkan proyek digital, mulai dari merumuskan tiga hal yang paling penting untuk dicapai. Setelah itu, bandingkan mitra berdasarkan kejelasan proses dan transparansi ruang lingkup.

TIMA Codecraft berbasis di Sleman, D.I. Yogyakarta, dan melayani pengembangan web, mobile apps, UI/UX, SaaS, serta integrasi pembayaran. Anda bisa melihat [layanan kami](/services), mencoba [kalkulator estimasi](/pricing#kalkulator), atau [menghubungi kami](/contact) untuk berdiskusi.
`,_=`---
title: Cara Memilih Tech Stack untuk Produk Digital: Web, Mobile, atau Keduanya
date: 2026-06-28
image: /og/memilih-tech-stack.png
excerpt: Nuxt, Laravel, Flutter, atau WordPress? Panduan jujur memilih teknologi berdasarkan kebutuhan bisnis, anggaran, dan rencana jangka panjang — bukan tren.
---

## Tidak Ada Stack Terbaik, Hanya yang Paling Cocok

Pertanyaan "teknologinya pakai apa?" hampir selalu muncul di awal diskusi proyek. Jawabannya tidak ditentukan oleh tren, tapi oleh tiga hal: **siapa penggunanya, bagaimana produk ini dirawat, dan berapa anggaran tim Anda**.

## Mulai dari Bentuk Produknya

### Konten & Presentasi (Website Company Profile, Landing Page)

Kalau tujuannya informasi dan SEO, yang penting cepat dimuat dan mudah dibaca Google. Opsi yang masuk akal:

- **Statis/modern (Nuxt, Astro, dll.)** — performa sangat baik, fleksibel, butuh developer untuk perubahan besar.
- **CMS (WordPress)** — klien bisa mengedit sendiri dengan mudah, ekosistem plugin luas, tapi perlu disiplin menjaga keamanan dan performa.

Aturan praktisnya: kalau konten sering diubah sendiri oleh tim non-teknis, CMS sering lebih hemat jangka panjang. Kalau performa dan diferensiasi prioritas, stack modern lebih pas.

### Sistem Operasional (Dashboard, POS, HRIS, SaaS)

Di sini logika bisnis dan data yang kompleks jadi inti. Pola yang umum dan teruji:

- **Backend API + frontend terpisah** (mis. Laravel + Vue/Nuxt) — jelas perannya, mudah diuji, dan frontend mobile bisa memakai API yang sama.
- Database relasional (PostgreSQL/MySQL) untuk data transaksional — struktur, relasi, dan integritasnya sudah terjawab.

Hati-hati memilih "framework admin instan" untuk sistem inti: cepat di awal, sering mahal saat dikustomisasi.

### Aplikasi Mobile

- **Flutter / React Native (cross-platform)** — satu basis kode untuk Android & iOS; pilihan paling realistis untuk tim kecil dan anggaran terbatas.
- **Native (Kotlin/Swift)** — hanya kalau memang butuh performa atau integrasi sistem tingkat dalam.

Untuk mayoritas aplikasi bisnis (absensi, pemesanan, katalog), cross-platform lebih dari cukup.

## Tiga Pertanyaan Penentu

1. **Siapa yang merawat 2–3 tahun ke depan?** Pilih stack yang dikuasai tim yang akan memegang proyek — bukan yang paling populer di Twitter.
2. **Apakah produk ini akan punya aplikasi mobile?** Kalau ya, desain backend sebagai API sejak awal menghemat kerja besar nanti.
3. **Seberapa sering berubah?** Produk yang masih divalidasi sebaiknya dibangun dengan biaya perubahan rendah: monolit rapi lebih baik daripada microservices prematur.

## Yang Sering Dilupakan

- **Biaya infrastruktur.** Cloud, email transaksional, dan domain adalah pengeluaran berjalan — tanyakan estimasinya sebelum memutuskan arsitektur.
- **Keberlanjutan vendor.** Membangun di platform no-code tertentu bisa membuat produk tidak bisa dipindah. Pastikan Anda memegang kode dan datanya.
- **Dokumentasi & serah terima.** Stack apa pun gagal kalau tidak ada dokumentasi alur dan akses yang jelas saat proyek diserahkan.

## Kesimpulan

Pilih dari bentuk produknya, bukan dari trennya: konten → website cepat atau CMS; sistem → API + frontend; mobile → cross-platform kecuali ada alasan kuat. Kalau Anda masih menimbang untuk kasus spesifik, [ceritakan kebutuhan Anda](/contact) — rekomendasi stack yang baik selalu bisa dipertanggungjawabkan alasannya.
`,v=`---
title: Mengapa UMKM Perlu Website Profesional (dan Bukan Hanya Media Sosial)
date: 2026-06-07
image: /og/website-umkm.png
excerpt: Media sosial penting, tapi bukan milik Anda. Pelajari kenapa website profesional jadi fondasi digital UMKM yang ingin tumbuh dan mudah ditemukan di Google.
---

## Media Sosial Bukan Aset, Sewa Lahan

Akun Instagram, TikTok, atau WhatsApp Business memang cepat dibangun. Tapi ada satu masalah mendasar: **platformnya bukan milik Anda**. Perubahan algoritma, pembatasan akun, atau penonaktifan bisa menghapus akses ke pelanggan yang sudah Anda bangun bertahun-tahun dalam semalam.

Website adalah kebalikannya. Domain dan kontennya Anda kendalikan sepenuhnya — tidak ada algoritma yang bisa menyembunyikan halaman Anda dari pelanggan yang mencarinya.

## Tiga Fungsi Website untuk UMKM

### 1. Ditemukan Saat Dicari (SEO)

Orang yang ingin membeli cenderung mencari di Google, bukan scroll media sosial. Ketika Anda menulis "jasa catering Yogyakarta" atau "grosir batik Pekalongan", yang muncul adalah website — bukan feed Instagram. Website memberi Anda kesempatan itu; profil media sosial hampir tidak pernah muncul di hasil pencarian non-platform.

### 2. Membangun Kredibilitas

Calon pelanggan yang serius sering mengecek "apakah bisnis ini punya alamat digital yang jelas?" Website dengan informasi lengkap — layanan, harga, kontak, kebijakan privasi — memberi sinyal profesionalitas yang sulit dicapai akun media sosial saja.

### 3. Pusat Data yang Bisa Diukur

Di website Anda bisa melihat siapa yang datang, dari mana, halaman mana yang menarik, dan berapa banyak yang menghubungi lewat formulir. Di media sosial, datanya milik platform dan sangat terbatas.

## Tapi Tetap Gabungkan dengan Media Sosial

Saran kami bukan "hapus media sosial". Pembagian peran yang sehat:

- **Media sosial** untuk membangun kesadaran dan interaksi harian.
- **Website** sebagai tujuan akhir: katalog, penawaran, formulir kontak, dan informasi lengkap.

Tautkan keduanya — bio media sosial mengarah ke website, dan website punya tombol ke kanal sosial Anda.

## UMKM Butuh Website Seperti Apa?

Tidak harus rumit. Untuk memulai, cukup:

1. Halaman profil & layanan yang jelas (siapa Anda, apa yang ditawarkan).
2. Kontak yang mudah (WhatsApp, formulir, alamat).
3. Beberapa halaman konten yang menjawab pertanyaan pelanggan — ini yang mulai mendatangkan trafik dari Google.
4. Kecepatan loading baik dan tampilan rapi di HP — mayoritas pelanggan UMKM membuka link dari ponsel.

Itulah lingkup [layanan company profile dan landing page](/services) yang biasa kami bangun untuk UMKM — dan alasan kami menaruh harga paket awal yang masuk akal di halaman [pricing](/pricing).

## Kesimpulan

Media sosial menyewa tanah Anda; website memilikinya. Untuk UMKM yang ingin bertahan lebih dari satu tren, keduanya penting — tapi fondasinya sebaiknya di rumah sendiri.
`,y=`---
title: Mengenal Vue 3 — Framework Modern untuk Web Development
date: 2026-05-17
image: /og/mengenal-vue-3.png
excerpt: Vue 3 hadir dengan Composition API, performa lebih cepat, dan TypeScript support yang lebih baik. Simak kenapa kami memilih Vue 3 untuk proyek klien.
---

## Apa itu Vue 3?

Vue 3 adalah versi terbaru dari framework JavaScript progresif Vue.js. Dirilis dengan perubahan fundamental pada arsitektur internalnya, Vue 3 menawarkan performa yang lebih cepat, bundle size yang lebih kecil, dan API yang lebih fleksibel.

## Composition API

Salah satu fitur unggulan Vue 3 adalah **Composition API**. Berbeda dengan Options API yang memisahkan kode berdasarkan tipe (data, methods, computed), Composition API memungkinkan kita mengelompokkan logika berdasarkan fitur.

\`\`\`vue
<script setup>
import { ref, onMounted } from 'vue'

const count = ref(0)

onMounted(() => {
  console.log('Komponen telah dimuat!')
})
<\/script>
\`\`\`

## Performa Lebih Cepat

Vue 3 menggunakan **Proxy-based reactivity system** yang lebih cepat dibandingkan Object.defineProperty di Vue 2. Hasilnya, rendering dan reaktivitas berjalan jauh lebih efisien.

## Kenapa Kami Memilih Vue 3?

Di TIMA Codecraft, kami memilih Vue 3 untuk proyek klien karena:

1. **Ringan** — Bundle size minimal, cocok untuk aplikasi dengan performa tinggi
2. **Fleksibel** — Bisa digunakan untuk SPA sederhana hingga aplikasi kompleks
3. **Ekosistem matang** — Vue Router, Pinia, Vite — semuanya terintegrasi dengan baik
4. **TypeScript support** — Developer experience yang lebih baik dengan type safety

Kesimpulannya, Vue 3 adalah pilihan tepat untuk membangun aplikasi web modern yang cepat, skalabel, dan mudah dipelihara.
`,b=`---
title: 5 Cara Optimalisasi Kecepatan Website untuk SEO & Konversi
date: 2026-05-10
image: /og/optimalisasi-kecepatan.png
excerpt: Kecepatan website mempengaruhi ranking SEO dan tingkat konversi. Pelajari 5 cara praktis mengoptimalkan performa website Anda.
---

## Kenapa Kecepatan Website Penting?

Google menjadikan **Core Web Vitals** sebagai faktor ranking sejak 2021. Website yang lambat tidak hanya kehilangan posisi di hasil pencarian, tetapi juga kehilangan pengunjung — 53% pengguna akan meninggalkan website yang memuat lebih dari 3 detik.

## 1. Optimasi Gambar

Gambar adalah penyebab terbesar website lambat. Gunakan format modern seperti **WebP** atau **AVIF** yang menawarkan kualitas setara dengan ukuran file jauh lebih kecil dibandingkan JPEG atau PNG.

## 2. Gunakan Lazy Loading

Terapkan lazy loading pada gambar dan iframe agar konten di luar layar tidak dimuat sampai pengguna menggulir ke bagian tersebut.

\`\`\`html
<img src="hero.webp" loading="lazy" alt="Hero Image" />
\`\`\`

## 3. Minimalisir CSS & JavaScript

Bundling dan minifikasi kode CSS/JavaScript secara otomatis mengurangi jumlah request HTTP. Tools seperti Vite dan Webpack sudah menyediakan fitur ini secara bawaan.

## 4. Manfaatkan Caching Browser

Dengan caching yang tepat, pengunjung yang kembali tidak perlu mengunduh ulang aset statis. Setel header \`Cache-Control\` untuk aset yang jarang berubah.

## 5. Pilih Hosting yang Tepat

Hosting dengan CDN (Content Delivery Network) mendistribusikan konten website ke server di berbagai lokasi geografis, mengurangi latency bagi pengguna di seluruh dunia.

Dengan menerapkan kelima langkah ini, Anda bisa meningkatkan skor performa website secara signifikan — dan pada akhirnya meningkatkan kepuasan pengguna serta konversi bisnis.
`,x=`---
title: Panduan Integrasi Payment Gateway untuk Aplikasi di Indonesia
date: 2026-07-19
image: /og/payment-gateway.png
excerpt: VA bank, e-wallet, QRIS, sampai kartu — cara memilih dan mengintegrasikan payment gateway (Midtrans/Xendit) dengan alur webhook yang aman dan rekonsiliasi yang benar.
---

## Payment Gateway Menyelesaikan Masalah Apa

Tanpa gateway, Anda harus membuat integrasi ke setiap bank dan penyedia dompet digital sendiri — kontrak, sertifikat, dan pemeliharaan per kanal. Gateway seperti **Midtrans** atau **Xendit** merangkumnya jadi satu API: pelanggan bebas memilih metode bayar, aplikasi Anda tinggal merespons status pembayarannya.

## Kanal Pembayaran yang Relevan di Indonesia

- **Virtual Account (VA)** — paling dominan untuk e-commerce dan SaaS B2B; nominal pasti, konfirmasi otomatis, biaya per transaksi flat dan murah.
- **QRIS** — kuat untuk pelanggan mobile dan transaksi offline-ke-online; scan dari aplikasi bank/e-wallet apa pun.
- **Dompet digital** (GoPay,OVO, ShopeePay, DANA) — penting kalau basis pelanggan Anda pembeli ritel lewat HP.
- **Kartu kredit** — perlu untuk B2B SaaS dan nilai transaksi besar; risiko chargeback dan biaya persentase lebih tinggi.
- **Gerai/toko fisik** (Alfamart, Indomaret) — relevan saat pelanggan Anda belum punya rekening bank.

Aturan praktis: mulai dari 2–3 kanal yang benar-benar dipakai target pasar Anda. Setiap kanal menambah biaya, alur uji, dan kompleksitas laporan.

## Yang Sering Salah: Percaya Respons Frontend

Ini kesalahan paling umum dan paling berbahaya. Ketika pelanggan menekan "Bayar", browser memberi tahu "berhasil" — tapi **yang bisa dipercaya hanya notifikasi dari server gateway**, bukan callback frontend.

Alur yang benar:

1. Aplikasi membuat transaksi ke gateway (server-side) dan menyimpan ID-nya.
2. Pelanggan menyelesaikan pembayaran di halaman/overlay gateway.
3. Gateway mengirim **webhook** ke server Anda: "transaksi X status paid".
4. Server memverifikasi tanda tangan keamanan (signature/HMAC) webhook, mencocokkan nominal, lalu baru menandai pesanan lunas.
5. Frontend hanya menampilkan status yang diminta dari server Anda — bukan dari respons browser.

Tanpa langkah 3–4, pesanan bisa "dibayar" dengan memutar halaman sukses.

## Rekonsiliasi dan Status Tertunda

Beberapa kanal (terutama transfer manual dan gerai) punya konfirmasi tertunda. Karena itu:

- Simpan status transaksi sebagai **state machine** (\`pending → paid / expired / failed / refunded\`), bukan boolean \`sudah_bayar\`.
- Jalankan pencocokan harian antara order di database Anda dan laporan settlement gateway — selisih kecil yang tidak ditemukan minggu ini jadi sulit dilacak bulan depan.
- Siapkan alur refund dan batalkan hak akses/fulfillment saat status berubah menjadi refund.

## Uji Sebelum Produksi

Semua gateway menyediakan mode sandbox. Minimal uji skenario ini sebelum live:

- Bayar sukses penuh (sampai webhook masuk).
- Transaksi kedaluwarsa.
- Webhook dikirim dua kali (harus idempoten — status tidak boleh berubah dua kali).
- Webhook dengan nominal tidak cocok (harus ditolak).

## Biaya yang Perlu Diasumsikan

Struktur biaya tiap penyedia berbeda (flat per VA, persentase per kartu, MDR QRIS). Angka pastinya berubah, jadi cek tabel tarif terbaru di situs resmi Midtrans/Xendit dan masukkan ke [estimasi biaya proyek](/pricing) — jangan menyalin angka dari artikel mana pun, termasuk ini.

## Kesimpulan

Integrasi pembayaran itu 20% hookup API, 80% disiplin status: webhook terverifikasi sebagai satu-satunya sumber kebenaran, state machine yang jelas, dan rekonsiliasi rutin. Kalau Anda butuh implementasinya, kami membahasnya di [layanan Payment Integration](/services#payment-integration).
`,S=`---
title: SEO Teknis untuk Website Baru: Checklist yang Sering Terlewat
date: 2026-10-04
image: /og/seo-teknis-website.png
excerpt: Struktur heading, canonical, sitemap, metadata, data terstruktur, dan Search Console — langkah teknis yang menentukan website baru Anda bisa ditemukan atau tidak.
---

## SEO Bukan Meta Description Saja

Banyak website baru "sudah pasang meta description" lalu dianggap SEO-friendly. Padahal fondasinya adalah hal-hal teknis yang membuat crawler bisa membaca, memahami, dan mempercayai struktur situs Anda. Ini checklist yang kami terapkan sejak hari pertama sebuah website diluncurkan.

## Fondasi Halaman

1. **Satu \`<h1>\` per halaman**, heading berikutnya bertingkat (\`h2\` → \`h3\`) tanpa melompat level. Google memakai struktur ini untuk memahami topik halaman.
2. **Title tag unik per halaman** (±50–60 karakter) dan **description yang ditulis untuk manusia**, bukan template kosong yang terduplikasi di 30 halaman.
3. **URL bersih dan stabil** — \`/blog/payment-gateway\` lebih baik daripada \`/?p=123\`. Kalau URL berubah, buat redirect 301; jangan biarkan 404.
4. **Canonical link** di setiap halaman untuk mencegah konten duplikat (mis. versi dengan parameter tracking) memecah sinyal ranking.

## Fondasi Situs

5. **Sitemap.xml** yang akurat dan didaftarkan ke Google Search Console. Sitemap bukan jaminan di-index, tapi tanpa sitemap Anda membuang kesempatan.
6. **robots.txt** yang tidak memblokir aset penting (CSS/JS) dan tidak tanpa sengaja memblokir seluruh situs — kasus klasik staging yang ikut terpublikasi.
7. **HTTPS aktif** dengan redirect dari HTTP — sudah jadi sinyal ranking dasar sejak lama.
8. **Mobile-friendly nyata**: konten yang sama, tidak ada horizontal scroll, target sentuh cukup besar. Google mengindeks versi mobile situs Anda, bukan versi desktop-nya.

## Konten yang Bisa Dipahami Mesin

9. **Data terstruktur (JSON-LD)** sesuai jenis halaman: \`Organization\` untuk profil perusahaan, \`Article\` untuk blog, \`BreadcrumbList\` untuk navigasi. Ini meningkatkan cara halaman tampil di hasil pencarian.
10. **Tautan internal yang masuk akal** — artikel baru menunjuk ke halaman layanan terkait, halaman layanan menunjuk balik. Situs yang "berjaringan" lebih mudah dirayapi dan topiknya lebih jelas.
11. **Gambar dengan \`alt\` deskriptif dan nama file bermakna.** \`hero.webp\` tidak memberi sinyal apa-apa; \`dashboard-pos-multi-cabang.webp\` memberi konteks.

## Yang Dilakukan Setelah Live

12. **Search Console bukan hiasan.** Pantau halaman mana yang muncul, kata kunci apa yang membawa trafik, dan error index — ini satu-satunya data langsung dari sisi Google.
13. **Core Web Vitals** (LCP, CLS, INP) diukur berkala. Perbaikan performa adalah pekerjaan SEO yang hasilnya terukur.
14. **Konsistensi lebih penting dari trik.** Website baru biasanya butuh beberapa bulan sebelum traffic organik bergerak; perubahan besar tiap minggu justru mengacaukan evaluasi.

## Kesimpulan

SEO teknis itu kerjanya di awal dan murah: struktur heading, canonical, sitemap, metadata, dan JSON-LD diselesaikan saat pembangunan, bukan ditambal setahun kemudian. Sisanya adalah konten yang menjawab pertanyaan pembaca — dan itu tidak bisa diotomasi.

Kami menerapkan seluruh checklist ini di setiap proyek [web development](/services#web-development) — kalau website Anda sudah berjalan tapi terasa "tak terlihat" di Google, [diskusi gratis](/contact) bisa jadi titik mulai yang baik.
`,C=`---
title: SiDesa — Transformasi Digital Tata Kelola dan Pelayanan Publik Desa Modern
date: 2026-10-14
image: /og/sidesa.png
excerpt: Bagaimana SiDesa membantu pemerintah desa mendigitalisasi administrasi kependudukan, mempercepat layanan surat warga, dan mewujudkan transparansi publik yang inklusif.
---

## Transformasi Digital dari Akar Rumput

Desa adalah fondasi pelayanan publik di Indonesia. Dari pengurusan dokumen kependudukan, surat pengantar, hingga pencatatan bantuan sosial, sebagian besar interaksi pertama masyarakat dengan birokrasi dimulai di kantor desa.

Namun di banyak daerah, pengelolaan administrasi desa masih menghadapi kendala klasik:
- **Arsip fisik yang rentan rusak atau hilang**: Berkas kependudukan yang menumpuk di lemari dan sulit dicari kembali saat dibutuhkan.
- **Waktu pembuatan surat yang memakan waktu**: Warga harus mengantre lama karena aparat desa menyusun format surat secara manual satu per satu.
- **Validitas data demografi yang belum real-time**: Perubahan status warga seperti kelahiran, kematian, atau mutasi domisili sering terlambat diperbarui.

Untuk menjawab kebutuhan tersebut, **SiDesa (Sistem Informasi Desa)** hadir sebagai solusi perangkat lunak yang dirancang khusus untuk memodernisasi tata kelola dan layanan publik desa.

---

## Apa itu SiDesa?

**SiDesa** adalah platform sistem informasi desa berbasis web yang menyatukan manajemen kependudukan, otomasi persuratan, dan portal transparansi publik ke dalam satu ekosistem terpadu.

Dengan antarmuka yang bersih dan mudah digunakan oleh operator desa sekalipun, SiDesa menjembatani kebutuhan aparatur desa dalam bekerja lebih cepat, akurat, dan transparan.

---

## Fitur Unggulan SiDesa

Berikut adalah kapabilitas utama yang ditawarkan oleh platform SiDesa:

### 1. Manajemen Kependudukan Terintegrasi
Pencatatan data penduduk berbasis Nomor Induk Kependudukan (NIK) dan Nomor Kartu Keluarga (KK). Sistem menyediakan filter demografi otomatis (berdasarkan usia, pekerjaan, tingkat pendidikan, hingga status penerima bantuan), mempermudah pelaporan ke tingkat kecamatan maupun dinas sosial.

### 2. Generator Surat Digital Instan
Aparatur desa tidak perlu lagi mengetik ulang data pemohon secara manual. Cukup pilih nama warga dan jenis surat yang diajukan (seperti Surat Keterangan Usaha, Domisili, SKCK, atau Surat Pengantar), sistem akan otomatis mengisi data identitas secara presisi dan siap dicetak lengkap dengan kode QR verifikasi keabsahan dokumen.

### 3. Portal Publik dan Transparansi Anggaran
SiDesa dilengkapi modul landing page publik desa yang ramah perangkat mobile. Warga desa dapat mengakses informasi transparansi penggunaan APBDes, membaca agenda kegiatan, pengumuman penting, hingga etalase promosi potensi UMKM lokal desa.

### 4. Keamanan dan Manajemen Hak Akses (RBAC)
Sistem dilengkapi proteksi data sensitif dengan pembagian peran kerja yang jelas antara Operator Pelayanan, Sekretaris Desa, dan Kepala Desa untuk persetujuan (approval) dokumen secara berjenjang.

---

## Stack Teknologi Modern dan Andal

Dalam membangun SiDesa, tim kami mengutamakan performa, keandalan jangka panjang, dan kemudahan deployment:

- **Backend**: **Laravel (PHP)** — Framework tangguh dengan arsitektur MVC yang aman, stabil, dan memiliki ekosistem ORM yang matang.
- **Frontend**: **Vue.js & Tailwind CSS** — Menyajikan antarmuka pengguna yang responsif, interaktif tanpa reload halaman yang lambat, serta ringan diakses di koneksi internet pedesaan.
- **Database**: **MySQL / MariaDB** — Mengelola relasi data penduduk berskala besar dengan indeks query yang teroptimasi.

\`\`\`bash
# Ringan dan fleksibel untuk diterapkan baik di server lokal (on-premise)
# kantor desa maupun cloud hosting modern
\`\`\`

---

## Dampak Nyata untuk Pelayanan Desa

Implementasi digitalisasi melalui SiDesa memberikan dampak terukur bagi efisiensi birokrasi desa:

1. **Efisiensi Waktu Layanan Hingga 80%** — Proses penerbitan surat pengantar yang biasanya memakan waktu belasan menit kini selesai hanya dalam 1–2 menit.
2. **Akurasi Data Tunggal** — Menghilangkan risiko duplikasi data warga atau salah ketik nomor identitas kependudukan.
3. **Meningkatkan Kepercayaan Publik** — Transparansi publik desa membuka keterlibatan aktif warga dalam pembangunan desa yang akuntabel.

---

## Proyek Open-Source & Akses Demo Langsung

Kami percaya bahwa akselerasi digitalisasi publik akan berkembang jauh lebih pesat melalui keterbukaan dan kolaborasi komunitas. Oleh karena itu, **SiDesa sengaja kami bangun dan rilis sebagai perangkat lunak *open-source*** agar dapat dipelajari, digunakan, serta dikembangkan bersama oleh para pengembang perangkat lunak, pegiat desa digital, maupun akademisi di seluruh Indonesia.

Anda dapat mengeksplorasi aplikasi secara langsung atau turut berkontribusi pada pengembangan kodenya:

- **🌐 Live Demo SiDesa**: [sidesa.timacodecraft.com](https://sidesa.timacodecraft.com)  
  *Coba langsung antarmuka portal informasi publik desa dan dashboard pelayanan administrasi kependudukan.*
- **💻 Repositori Pengembangan (GitHub)**: [github.com/TIMA-codecraft/sidesa](https://github.com/TIMA-codecraft/sidesa)  
  *Lihat source code, laporkan issue, diskusikan fitur, atau kirimkan pull request untuk berkolaborasi bersama kami.*

### Butuh Bantuan Instalasi & Implementasi?

Bagi aparatur pemerintah desa, pengurus komunitas, atau lembaga yang ingin menerapkan SiDesa tetapi membutuhkan **pendampingan teknis** — mulai dari penyiapan server hosting, konfigurasi domain desa (.desa.id), migrasi data kependudukan awal, kustomisasi format surat, hingga pelatihan operator — Anda dapat langsung menghubungi tim **TIMA Codecraft**.

Kami siap membantu proses deployment dan kustomisasi sistem agar SiDesa dapat segera berjalan optimal dan aman di desa Anda:

- **WhatsApp**: [0851-5844-8900](https://wa.me/6285158448900)
- **Email**: [timacodecraft@gmail.com](mailto:timacodecraft@gmail.com)
- **Form Konsultasi**: Kunjungi halaman [Hubungi Kami](/contact)

---

## Kesimpulan

Modernisasi desa bukan lagi sekadar wacana, melainkan kebutuhan mendesak untuk mewujudkan pelayanan publik yang cepat, inklusif, dan bebas hambatan birokrasi. Melalui platform **SiDesa**, kami di TIMA Codecraft berkomitmen untuk terus menghadirkan karya teknologi yang memberikan manfaat nyata bagi masyarakat.

Jika Anda tertarik untuk berkolaborasi, membutuhkan instalasi, atau ingin membangun solusi sistem kustom lainnya, jangan ragu untuk berdiskusi bersama tim kami.
`;function w(e){if(!e||typeof e!=`string`)return{data:{},content:``};let t=e.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);if(!t)return{data:{},content:e.trim()};let n=t[1],r=t[2].trim(),i={};return n.split(/\r?\n/).forEach(e=>{let t=e.indexOf(`:`);t>0&&(i[e.slice(0,t).trim()]=e.slice(t+1).trim())}),{data:i,content:r}}function T(e,t=`id`){if(!e)return``;let n=new Date(e);if(isNaN(n.getTime()))return``;let r=t===`en`?`en-US`:`id-ID`;return n.toLocaleDateString(r,{year:`numeric`,month:`long`,day:`numeric`})}function E(){let{locale:E}=e(),D=Object.assign({"/content/blog/biaya-membuat-website.md":n,"/content/blog/checklist-rilis-aplikasi.md":r,"/content/blog/desain-ui-ux-untuk-konversi.md":i,"/content/blog/en/biaya-membuat-website.md":a,"/content/blog/en/checklist-rilis-aplikasi.md":o,"/content/blog/en/desain-ui-ux-untuk-konversi.md":s,"/content/blog/en/memilih-software-house-yogyakarta.md":c,"/content/blog/en/memilih-tech-stack-produk-digital.md":l,"/content/blog/en/mengapa-umkm-perlu-website.md":u,"/content/blog/en/mengenal-vue-3.md":d,"/content/blog/en/optimalisasi-kecepatan-website.md":f,"/content/blog/en/panduan-integrasi-payment-gateway.md":p,"/content/blog/en/seo-teknis-website-baru.md":m,"/content/blog/en/sidesa-transformasi-digital-desa.md":h,"/content/blog/memilih-software-house-yogyakarta.md":g,"/content/blog/memilih-tech-stack-produk-digital.md":_,"/content/blog/mengapa-umkm-perlu-website.md":v,"/content/blog/mengenal-vue-3.md":y,"/content/blog/optimalisasi-kecepatan-website.md":b,"/content/blog/panduan-integrasi-payment-gateway.md":x,"/content/blog/seo-teknis-website-baru.md":S,"/content/blog/sidesa-transformasi-digital-desa.md":C});return t(()=>Object.entries(D).filter(([e])=>E.value===`en`?e.includes(`/blog/en/`):!e.includes(`/blog/en/`)).map(([e,t])=>{let n=e.split(`/`).pop().replace(/\.md$/,``),{data:r,content:i}=w(t),a=i.trim().split(/\s+/).filter(Boolean).length;return{slug:n,title:r.title||n,date:T(r.date,E.value),rawDate:r.date||``,readMinutes:Math.max(1,Math.round(a/200)),image:r.image||``,excerpt:r.excerpt||`${i.slice(0,160)}...`,content:i}}).sort((e,t)=>new Date(t.rawDate)-new Date(e.rawDate)))}export{E as t};