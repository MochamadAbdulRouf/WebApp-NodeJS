const express = require('express');
const path = require('path');
const app = express();

// Konfigurasi Port: Ambil dari environment variable atau default ke 3000
const PORT = process.env.PORT || 3000;

// Setup Templating Engine EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Setup folder 'public' untuk aset statis (CSS, images, JS)
app.use(express.static(path.join(__dirname, 'public')));

// --- ROUTING ---
app.get('/', (req, res) => {
  res.render('index', { title: 'Home' });
});

app.get('/about', (req, res) => {
  res.render('about', { title: 'Tentang Kami' });
});

app.get('/services', (req, res) => {
  res.render('services', { title: 'Layanan Kami' });
});

app.get('/contact', (req, res) => {
  res.render('contact', { title: 'Hubungi Kami' });
});

// Jalankan Server
app.listen(PORT, () => {
  console.log(`Server TeknoSolusi Prima berjalan di http://localhost:${PORT}`);
});