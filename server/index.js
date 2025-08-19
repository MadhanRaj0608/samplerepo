import express from 'express';
import cors from 'cors';
import multer from 'multer';

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

app.get('/ping', (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

// Dummy AI endpoint — replace with real model integration later
app.post('/upload', upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file provided' });
  // In a real app you'd call your ML service here.
  // We'll just return a fake "prediction"
  const sizeKB = Math.round(req.file.size / 1024);
  const fake = Math.random() > 0.5 ? 'benign' : 'malignant';
  res.json({
    filename: req.file.originalname,
    sizeKB,
    prediction: fake,
    confidence: Number((0.6 + Math.random() * 0.39).toFixed(2))
  });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
