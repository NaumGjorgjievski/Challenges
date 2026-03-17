import { useParams } from "react-router-dom";
import { useRestaurant } from "../context/RestaurantContext";
import React, { useState } from "react";

const RestaurantDetail = () => {
  const { id } = useParams();
  const { restaurant, loading, setRestaurant } = useRestaurant();

  const [author, setAuthor] = useState("");
  const [comment, setComment] = useState("");
  const [stars, setStars] = useState(5);

  if (loading) return <p>Loading...</p>;

  const currentRestaurant = restaurant.find((r) => r.id === id);

  if (!currentRestaurant) return <p>Restaurant not found</p>;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentRestaurant) return;

    const newReview = {
      id: Date.now().toString(),
      author,
      comment,
      stars,
    };

    const updateReviewsList = currentRestaurant.reviewsList
      ? [...currentRestaurant.reviewsList, newReview]
      : [newReview];

    const average =
      updateReviewsList.reduce((acc, r) => acc + r.stars, 0) /
      updateReviewsList.length;

    const updateRestaurant = {
      ...currentRestaurant,
      reviewsList: updateReviewsList,
      reviews: Number(average.toFixed(1)),
    };

    const response = await fetch(
      `http://localhost:5001/restaurants/${currentRestaurant.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updateRestaurant),
      },
    );

    if (!response.ok) {
      console.log("PUT failed");
      return;
    }

    setRestaurant((prev) =>
      prev.map((r) => (r.id === currentRestaurant.id ? updateRestaurant : r)),
    );

    setAuthor("");
    setComment("");
    setStars(5);
  };

  return (
    <div>
      <h2>{currentRestaurant.businessname}</h2>
      <div className="details-main">
        <img
          src={currentRestaurant.image}
          alt={currentRestaurant.businessname}
        />
        <p>{currentRestaurant.reviews}</p>
        <p>Based on {currentRestaurant.reviewsList?.length || 0} reviews</p>
        <p>{currentRestaurant.phone}</p>
        <p>{currentRestaurant.email}</p>
        <p>{currentRestaurant.address}</p>
      </div>
      <h2>Reviews</h2>
      <div className="reviews-main">
        <div className="review-one">
          {currentRestaurant.reviewsList &&
          currentRestaurant.reviewsList.length > 0 ? (
            currentRestaurant.reviewsList.map((review) => (
              <div className="review-out">
                <div key={review.id} className="review">
                  <p>
                    <span className="bold-rev">Author:</span> {review.author}
                  </p>
                  <p>
                    <span className="bold-rev">Message:</span> {review.comment}
                  </p>
                  <p>
                    <span className="bold-rev">Stars:</span> {review.stars}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p>No reviews yet</p>
          )}
        </div>
      </div>
      <div>
        <h2>Review Form</h2>
        <div className="form-class">
          <form onSubmit={handleSubmit}>
            <input
              className="input-height"
              type="text"
              placeholder="Your name"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              required
            />

            <textarea
              className="input-height"
              placeholder="Your comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />

            <div className="stars-slider">
              <input
                type="range"
                min="1"
                max="5"
                step="1"
                value={stars}
                onChange={(e) => setStars(Number(e.target.value))}
              />
              <p>{stars} ⭐</p>
            </div>

            <button className="form-submit-button" type="submit">
              Leave a review
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetail;
