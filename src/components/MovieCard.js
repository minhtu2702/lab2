import { Card, Button, Badge } from "react-bootstrap";
import { FaTicketAlt } from "react-icons/fa";

const MovieCard = ({ movie, onBuyTicket }) => {
  const { id, name, genre, price, availableTickets, totalTickets, image } =
    movie;
  const isOutOfStock = availableTickets === 0;

  return (
    <Card className="h-100 w-100">
      <Card.Img variant="top" src={image} alt={name} className="movie-img" />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{name}</Card.Title>
        <div className="mb-2">
          {isOutOfStock ? (
            <Badge bg="danger">OUT OF STOCK</Badge>
          ) : (
            <Badge bg="success">AVAILABLE</Badge>
          )}{" "}
        </div>
        <Card.Text className="mb-1">Genre: {genre}</Card.Text>
        <Card.Text className="mb-1">Ticket Price: {price} VND</Card.Text>
        <Card.Text className="mb-1">
          Available ticket quantity: {availableTickets} / {totalTickets}
        </Card.Text>
        <Button
          className="mt-auto"
          variant={isOutOfStock ? "secondary" : "danger"}
          disabled={isOutOfStock}
          onClick={() => onBuyTicket(id)}
        >
          <div className="me-1" />
          {isOutOfStock ? "SOLD OUT" : "BUY TICKET"}
        </Button>
      </Card.Body>
    </Card>
  );
};

export default MovieCard;
