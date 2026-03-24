const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  done: { type: Number, default: 0 },
  importance: String,
  categoria: String,
  titulo: String,
  descripcion: String,
  fecha: String,
  deleted: { type: Number, default: 0 },
  status: { type: String, default: 'pendiente' }
});

const proyectoSchema = new mongoose.Schema({
  nombre: String
});

const pasoSchema = new mongoose.Schema({
  proyecto_id: String,
  nombre: String,
  fecha_inicio: String,
  fecha_fin: String,
  status: { type: String, default: 'pendiente' }
});

const categoriaSchema = new mongoose.Schema({
  nombre: String
});

const analyticsSchema = new mongoose.Schema({
  event: String,
  meta: { type: String, default: '' },
  timestamp: { type: String, default: () => new Date().toLocaleString() }
});

module.exports = {
  Event: mongoose.model('Event', eventSchema),
  Proyecto: mongoose.model('Proyecto', proyectoSchema),
  Paso: mongoose.model('Paso', pasoSchema),
  Categoria: mongoose.model('Categoria', categoriaSchema),
  Analytics: mongoose.model('Analytics', analyticsSchema),
};