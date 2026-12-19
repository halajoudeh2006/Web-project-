import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Movie from './models/Movie.js';

dotenv.config();

const sampleMovies = [
  {
    title: 'Pulp Fiction',
    category: 'Crime',
    rating: 8.9,
    year: 1994,
    description: 'Intertwining stories of crime in Los Angeles.',
  },
  {
    title: 'Se7en',
    category: 'Mystery',
    rating: 8.6,
    year: 1995,
    description: 'Two detectives track a serial killer using the seven deadly sins.',
  },
  {
    title: 'Inception',
    category: 'Sci-Fi',
    rating: 8.8,
    year: 2010,
    description: 'A thief steals secrets through dream-sharing technology.',
  },
];

async function runSeed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const existingCount = await Movie.countDocuments();
    if (existingCount === 0) {
      await Movie.insertMany(sampleMovies);
      console.log(`Inserted ${sampleMovies.length} movies into MongoDB`);
    } else {
      console.log(`Movies collection already has ${existingCount} documents; skipped seeding`);
    }
  } catch (err) {
    console.error('Seed error:', err.message);
  } finally {
    await mongoose.connection.close();
  }
}

runSeed();