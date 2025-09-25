const mongoose = require('mongoose');

const uri = 'mongodb://localhost:27017/nom_de_ta_db'; // Remplace par le nom de ta base

mongoose.connect(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;

db.on('error', console.error.bind(console, 'Erreur de connexion MongoDB:'));
db.once('open', () => {
  console.log('Connexion à MongoDB réussie');
});

module.exports = db;
