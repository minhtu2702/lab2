import { Container, Row, Col } from "react-bootstrap";
import MovieCard from "./MovieCard";

const MovieList = ({ movies, filter, onBuyTicket }) => {
  const title = filter === "All" ? "NOW SHOWING" : filter.toUpperCase();

  return (
    <Container id="movies" className="py-5">
      <h2 className="section-title">{title}</h2>

        <Row xs={1} sm={2} lg={3} className="g-4">
          {movies.map((movie) => (
            <Col key={movie.id}>
              <MovieCard movie={movie} onBuyTicket={onBuyTicket} />
            </Col>
          ))}
        </Row>
    
    </Container>
  );
};

export default MovieList;
