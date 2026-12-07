import { useEffect, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Banner from "./components/Banner";
import MovieList from "./components/MovieList";
import Footer from "./components/Footer";
import moviesData from "./data/movies";

function App() {
  const [movies, setMovies] = useState([]);       
  const [myTickets, setMyTickets] = useState([]);
  const [filter, setFilter] = useState("All");    

  useEffect(() => {
    setMovies(moviesData);
  }, []);

  const totalTickets = myTickets.reduce((sum, t) => sum + t.quantity, 0);

  const handleBuyTicket = (movieId) => {
    const movie = movies.find((m) => m.id === movieId);
    if (!movie || movie.availableTickets <= 0) return; 

    setMovies(
      movies.map((m) =>
        m.id === movieId
          ? { ...m, availableTickets: m.availableTickets - 1, soldTickets: m.soldTickets + 1 }
          : m
      )
    );

    const existed = myTickets.find((t) => t.movieId === movieId);
    if (existed) {
      setMyTickets(
        myTickets.map((t) => (t.movieId === movieId ? { ...t, quantity: t.quantity + 1 } : t))
      );
    } else {
      setMyTickets([
        ...myTickets,
        { movieId: movie.id, name: movie.name, price: movie.price, quantity: 1 },
      ]);
    }
  };

  const shownMovies =
    filter === "All" ? movies : movies.filter((m) => m.status === filter);

  return (
    <>
      <Header totalTickets={totalTickets} onFilter={setFilter} />
      <Banner />
      <MovieList movies={shownMovies} filter={filter} onBuyTicket={handleBuyTicket} />
      <Footer />
    </>
  );
}

export default App;
