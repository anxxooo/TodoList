import express from 'express';
import mongoose from 'mongoose';
import { PORT, urlDB } from './config.js';
import Tache from './models/tacheModel.js';
import cors from 'cors';

const app = express();

// Middleware pour parser le JSON
app.use(express.json());
app.use(cors());
app.get('/', async (req, res) => {
  try {
    const taches = await Tache.find({});
    return res.status(200).json({
      count: taches.length,
      data: taches,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).send({ message: error.message });
  }
});

app.post('/', async (req, res) => {
  try {
    if (!req.body.nom) {
      return res.status(400).send({
        message: 'Entrez le nom de la tache',
      });
    }

    const tache = await Tache.create({ nom: req.body.nom });
    return res.status(201).send(tache);
  } catch (error) {
    console.log(error.message);
    res.status(500).send({ message: error.message });
  }
});

// Assuming you have already imported necessary modules like Express and your Tache model

app.delete('/', async (req, res) => {
  const { id } = req.body;

  try {
      const deletedTache = await Tache.findByIdAndDelete(id);

      if (!deletedTache) {
          return res.status(404).send({ message: 'Tache not found' });
      }

      res.status(200).send({ message: 'Tache deleted successfully', deletedTache });
  } catch (error) {
      res.status(500).send({ message: 'Error deleting tache', error: error.message });
  }
});


mongoose.connect(urlDB)
  .then(() => {
    console.log('DB connectée');
    app.listen(PORT, () => {
      console.log('listening on port ' + PORT);
    });
  })
  .catch((err) => {
    console.log(err);
  });
