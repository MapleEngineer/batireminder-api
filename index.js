require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { Event, Proyecto, Paso, Categoria, Analytics } = require('./models');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb+srv://a01026916_db_user:WHKEyFWZI7jCCCRc@cluster0.6u6ua8j.mongodb.net/batireminder?appName=Cluster0')
  .then(() => console.log('Connected to MongoDB!'))
  .catch(err => console.error('MongoDB error:', err));

// ── EVENTS ──
app.get('/events', async (req, res) => {
  try {
    const filter = {};
    if (req.query.categoria) filter.categoria = req.query.categoria;
    if (req.query.deleted !== undefined) filter.deleted = parseInt(req.query.deleted);
    const events = await Event.find(filter).sort({ fecha: 1 });
    res.json(events);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/events', async (req, res) => {
  try {
    const event = await Event.create(req.body);
    res.json(event);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.patch('/events/:id', async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(event);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ── PROYECTOS ──
app.get('/proyectos', async (req, res) => {
  try {
    const proyectos = await Proyecto.find();
    res.json(proyectos);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/proyectos', async (req, res) => {
  try {
    const proyecto = await Proyecto.create(req.body);
    res.json(proyecto);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.delete('/proyectos/:id', async (req, res) => {
  try {
    await Proyecto.findByIdAndDelete(req.params.id);
    await Paso.deleteMany({ proyecto_id: req.params.id });
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ── PASOS ──
app.get('/pasos/:proyecto_id', async (req, res) => {
  try {
    const pasos = await Paso.find({ proyecto_id: req.params.proyecto_id });
    res.json(pasos);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/pasos', async (req, res) => {
  try {
    const paso = await Paso.create(req.body);
    res.json(paso);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.patch('/pasos/:id', async (req, res) => {
  try {
    const paso = await Paso.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(paso);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.delete('/pasos/:id', async (req, res) => {
  try {
    await Paso.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ── CATEGORIAS ──
app.get('/categorias', async (req, res) => {
  try {
    const cats = await Categoria.find();
    res.json(cats);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/categorias', async (req, res) => {
  try {
    const cat = await Categoria.create(req.body);
    res.json(cat);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.delete('/categorias/:id', async (req, res) => {
  try {
    await Categoria.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ── ANALYTICS ──
app.get('/analytics', async (req, res) => {
  try {
    const events = await Analytics.find().sort({ timestamp: -1 }).limit(50);
    res.json(events);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/analytics', async (req, res) => {
  try {
    const event = await Analytics.create(req.body);
    res.json(event);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API running on port ${PORT}`));