import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { Link, useParams } from "react-router-dom";
import Book from "  ../components/Book";
import Price from "../components/Price";
import Rating from "../components/Rating";

const BookInfo = ({ books, addToCart, cart = [] }) => {
  const { id } = useParams();
  const book = books.find((book) => +book.id === +id);

  if (!book) {
    return null;
  }

  function addBookToCart(selectedBook) {
    addToCart(selectedBook);
  }

  function bookExistsOnCart() {
    return cart.some((item) => +item.id === +id);
  }

  return (
    <div id="books__body">
      <main id="books__main">
        <div className="books__container">
          <div className="row">
            <div className="book__selected--top">
              <Link to="/books" className="book__link">
                <FontAwesomeIcon icon="arrow-left" />
              </Link>
              <Link to="/books" className="book__link">
                <h2 className="book__selected--title--top">Books</h2>
              </Link>
            </div>

            <div className="book__selected">
              <figure className="book__selected--figure">
                <img
                  src={book.url}
                  alt={book.title}
                  className="book__selected--img"
                />
              </figure>
              <div className="book__selected--description">
                <h2 className="book__selected--title">{book.title}</h2>
                <Rating rating={book.rating} />
                <div className="book__selected--price">
                  <Price
                    originalPrice={book.originalPrice}
                    salePrice={book.salePrice}
                  />
                </div>
                <div className="book__summary">
                  <div className="book__summary--title">Summary</div>
                  <p className="book__summary__para">
                    Lorem ipsum dolor sit amet consectetur adipisic
                    Perferendis nisi culpa totam. Laudantium iusto
                    tempora consequatur repellat aperiam, minima nu
                    ipsa architecto magnam, qui eligendi sit deleni
                  </p>
                  <p className="book__summary__para">
                    Lorem ipsum dolor sit amet consectetur adipisic
                    Perferendis nisi culpa totam. Laudantium iusto
                    tempora consequatur repellat aperiam, minima nu
                    ipsa architecto magnam, qui eligendi sit deleni
                  </p>
                </div>
                {bookExistsOnCart() ? (
                  <Link to="/cart" className="book__link">
                    <button type="button" className="btn">
                      Checkout
                    </button>
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="btn"
                    onClick={() => addBookToCart(book)}
                  >
                    Add to cart
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="books__container">
          <div className="row">
            <div className="book__selected--top">
              <h2 className="book__selected--title--top">Recommended Books</h2>
            </div>
            <div className="books">
              {books
                .filter((item) => item.rating === 5 && +item.id !== +id)
                .slice(0, 4)
                .map((item) => (
                  <Book book={item} key={item.id} />
                ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BookInfo;