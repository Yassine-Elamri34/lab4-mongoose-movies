import "dotenv/config";
import express from "express";
import path from "path";

import db from "./components/movies/db.js"; 
const __dirname = import.meta.dirname;

const app = express();
const port = process.env.PORT || "8888";

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");

app.use(express.static(path.join(__dirname, "public")));

app.get("/", async (request, response) => {

  let movieList = await db.getMovies();   

  if (!movieList.length) {                
    await db.initializeMovies();          
    movieList = await db.getMovies();     
  }

  response.render("index", {              
    movies: movieList
  });
});

app.get("/add", async (request, response) => {
  response.redirect("/");                
});

app.get("/update", async (request, response) => {

  await db.updateMovieRating("Inception", "R"); 

  response.redirect("/");
});
app.get("/delete", async (request, response) => {

  await db.deleteMoviesByRating("R");   

  response.redirect("/");
});


app.listen(port, () => {
  console.log(`Listening on http://localhost:${port}`);
});
