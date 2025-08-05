const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/listings', (req, res) => {
  res.json([
    {
      id: 1,
      title: "Sample Horse",
      price: 3500,
      image: "/horse.jpg"  // ✅ points to public/horse.jpg
    },
    {
      id: 2,
      title: "Cattle Trailer",
      price: 5200,
      image: "/trailer.jpg"  // ✅ points to public/trailer.jpg
    }
  ]);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});