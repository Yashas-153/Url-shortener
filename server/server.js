const express = require('express');
const cors = require('cors');
const urlRoutes = require('./routes/urlRoutes');
const redirectController = require('./controllers/redirectController');
const connectDB = require('./database/db_connection');

connectDB();
const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/urls', urlRoutes);

app.get("/:shortUrl",redirectController.getOriginalUrl)

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.get("/check-backend", (req, res) => {
  res.json({ message: "Backend is working!" });
});