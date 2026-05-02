const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve folder public sebagai static files
app.use(express.static(path.join(__dirname, 'public')));

// Jalankan server
app.listen(PORT, () => {
  console.log(`✅ Eco-Track berjalan di http://localhost:${PORT}`);
});