import React, { useEffect, useState } from "react";
//import "./style.css";
import "./booksPage.css";
import man_reading from "../assets/img/student_boy.png";
import Screenshot from "../assets/img/Screenshot.jpg";
import Footer from "../components/Footer";

const BookCard = ({ title, view_link }) => {
  return (
    <div className="book-card">
      <img src={Screenshot} alt={title} />
      <h3>{title}</h3>
      <a href={view_link} target="_blank" rel="noopener noreferrer" className="view-button">
        View Book
      </a>
    </div>
  );
};

const BooksGrid = ({ books }) => {
  return (
    <div className="books-grid">
      {books.map((book, index) => (
        <BookCard key={index} title={book.title} cover={book.cover} view_link={book.view_link} />
      ))}
    </div>
  );
};

const BooksPage = () => {
  const [books, setBooks] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetch("/books.json")
      .then((response) => response.json())
      .then((data) => setBooks(data))
      .catch((error) => console.error("Error fetching books:", error));
  }, []);

  // Filter books based on search query
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h2>Explore Thousands of Books</h2>
            <p>Browse our collection by categories, reviews, and more.</p>
          </div>
          <div className="hero-image">
            <img src={man_reading} alt="Man Reading" className="contact-image" />
          </div>
        </div>
      </section>

      {/* Search Bar */}
      <section className="search-sort">
        <div className="search-bar">
          <input
            type="text"
            id="book-search"
            placeholder="Search for a book..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </section>

      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold text-center mb-6">Books Library</h1>
        {filteredBooks.length > 0 ? <BooksGrid books={filteredBooks} /> : <p className="text-center">No books found.</p>}
      </div>
      <Footer />
    </div>
  );
};

export default BooksPage;
