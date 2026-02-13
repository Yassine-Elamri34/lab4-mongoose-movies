import mongoose from "mongoose";

const dbUrl = process.env.MONGO_URI;
// const dbUrl = `${process.env.MONGO_URI}${process.env.DB_NAME}`;



const MovieSchema = new mongoose.Schema({
  title: String,
  year: Number,
  rating: String
});

const Movie = mongoose.model("Movie", MovieSchema);
await mongoose.connect(dbUrl);
async function initializeMovies() {
  const movieArray = [
    { title: "Inception", year: 2010, rating: "PG-13" },
    { title: "The Lion King", year: 1994, rating: "G" }
  ];

  await Movie.insertMany(movieArray);
}

async function getMovies() {
  return await Movie.find({});
}

async function updateMovieRating(title, newRating) {
  await Movie.updateOne(
    { title: String(title) },
    { rating: String(newRating) }
  );
}

async function deleteMoviesByRating(rating) {
  await Movie.deleteMany({ rating: String(rating) });
}
export default {
  initializeMovies,
  getMovies,
  updateMovieRating,
  deleteMoviesByRating   
};
