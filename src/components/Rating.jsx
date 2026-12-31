import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

const Rating = ({ rating }) => {
  const numericRating = Number(rating);

  if (!Number.isFinite(numericRating) || numericRating <= 0) {
    return null;
  }

  const fullStars = Math.floor(numericRating);
  const hasHalfStar = numericRating % 1 >= 0.5;

  return (
    <div className="book__ratings">
      {Array.from({ length: fullStars }, (_, index) => (
        <FontAwesomeIcon icon="star" key={`full-${index}`} />
      ))}
      {hasHalfStar && <FontAwesomeIcon icon="star-half-alt" />}
    </div>
  );
};

export default Rating;