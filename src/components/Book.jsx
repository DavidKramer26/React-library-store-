import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Rating from "./Rating";
import Price from "./Price";

const Book = ({ book }) => {
  const [img, setImg] = useState(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    setImg(null);

    const image = new Image();
    image.src = book.url;

    const timer = setTimeout(() => {
      if (!mountedRef.current) return;
      if (image.complete && image.naturalWidth > 0) {
        setImg(image.src);
      }
    }, 300);

    image.onload = () => {
      clearTimeout(timer);
      setTimeout(() => {
        if (mountedRef.current) {
          setImg(image.src);
        }
      }, 300);
    };

    image.onerror = () => {
      clearTimeout(timer);
      if (mountedRef.current) {
        // Fallback to book.url so cards don't stay stuck on skeletons
        setImg(book.url);
      }
    };

    return () => {
      mountedRef.current = false;
      clearTimeout(timer);
    };
  }, [book.url]);

  return (
    <div className="book">
      {img ? (
        <>
          <Link to={`/books/${book.id}`}>
            <figure className="book__img--wrapper">
              <img src={img} alt={book.title} className="book__img" />
            </figure>
          </Link>
          <div className="book__title">
            <Link to={`/books/${book.id}`} className="book__title--link">
              {book.title}
            </Link>
          </div>
          <Rating rating={book.rating} />
          <Price
            salePrice={book.salePrice}
            originalPrice={book.originalPrice}
          />
        </>
      ) : (
        <>
          <div className="book__img--skeleton"></div>
          <div className="skeleton book__title--skeleton"></div>
          <div className="skeleton book__rating--skeleton"></div>
          <div className="skeleton book__price--skeleton"></div>
        </>
      )}
    </div>
  );
};

export default Book;