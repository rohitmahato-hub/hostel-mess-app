import { useState } from "react";
import { Star } from "lucide-react";

function Feedback() {

  const [meal, setMeal] = useState("Breakfast");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {

    event.preventDefault();

    setError("");
    setSuccess("");

    if (rating === 0) {
      setError("Please select a rating.");
      return;
    }

    if (!comment.trim()) {
      setError("Please write your feedback.");
      return;
    }

    const feedbackData = {
      meal,
      rating,
      comment
    };

    console.log("Feedback submitted:", feedbackData);

    setSuccess("Thank you! Your feedback has been submitted.");

    setRating(0);
    setComment("");

  }

  return (

    <div className="feedback-page">

      <div className="feedback-header">
        <h1>Share Your Feedback ⭐</h1>

        <p>
          Your opinion helps us improve hostel food quality.
        </p>
      </div>

      <div className="feedback-card">

        <form onSubmit={handleSubmit}>

          <div className="input-group">

            <label>Select Meal</label>

            <select
              value={meal}
              onChange={(event) => setMeal(event.target.value)}
            >

              <option value="Breakfast">Breakfast</option>
              <option value="Lunch">Lunch</option>
              <option value="Dinner">Dinner</option>

            </select>

          </div>


          <div className="rating-section">

            <label>Rate Your Meal</label>

            <div className="stars">

              {[1, 2, 3, 4, 5].map((star) => (

                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="star-btn"
                  aria-label={`Rate ${star} out of 5`}
                >

                  <Star
                    size={32}
                    fill={star <= rating ? "#f59e0b" : "none"}
                    color="#f59e0b"
                  />

                </button>

              ))}

            </div>

            <p>
              {rating === 0
                ? "Select your rating"
                : `You rated this meal ${rating} out of 5`}
            </p>

          </div>


          <div className="input-group">

            <label>Your Comments</label>

            <textarea
              placeholder="Tell us about the food quality, taste, quantity..."
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              rows="5"
              maxLength="300"
            />

            <small>{comment.length}/300 characters</small>

          </div>


          {error && (
            <p className="error-message">{error}</p>
          )}

          {success && (
            <p className="success-message">{success}</p>
          )}


          <button type="submit" className="login-btn">
            Submit Feedback
          </button>

        </form>

      </div>

    </div>

  );

}

export default Feedback;