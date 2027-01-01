import { useState } from "react";
import { AlertCircle, Send } from "lucide-react";

function Complaints() {

  const [category, setCategory] = useState("Food Quality");
  const [description, setDescription] = useState("");
  const [anonymous, setAnonymous] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [complaints, setComplaints] = useState([
    {
        id: 1,
        category: "Food Quality",
        description: "Food was not fresh.",
        anonymous: false,
        status: "Pending"
    },
    {
        id: 2,
        category: "Hygiene",
        description: "Dining area needs cleaning.",
        anonymous: true,
        status: "In Progress"
    },
    {
        id: 3,
        category: "Food Quantity",
        description: "Insufficient food quantity.",
        anonymous: false,
        status: "Resolved"
    }
    ]);

  function handleSubmit(event) {

    event.preventDefault();

    setError("");
    setSuccess("");

    if (!description.trim()) {
      setError("Please describe your complaint.");
      return;
    }

    const complaintData = {
        id: Date.now(),
        category,
        description,
        anonymous,
        status: "Pending"
    };

    setComplaints((previousComplaints) => [
    complaintData,
    ...previousComplaints
    ]);

    console.log("Complaint submitted:", complaintData);

    setSuccess("Your complaint has been submitted successfully!");

    setDescription("");
    setAnonymous(false);
  }

  return (

    <div className="complaints-page">

      <div className="complaints-header">

        <div>
          <h1>Complaints Management</h1>

          <p>
            Share your concerns and help us improve hostel services.
          </p>
        </div>

        <AlertCircle size={32} />

      </div>


      <div className="complaint-card">

        <h2>Submit a Complaint</h2>

        <p className="complaint-subtitle">
          Tell us about the issue you're facing.
        </p>


        <form onSubmit={handleSubmit}>

          {/* Complaint Category */}

          <div className="input-group">

            <label>Complaint Category</label>

            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >

              <option value="Food Quality">Food Quality</option>

              <option value="Food Quantity">Food Quantity</option>

              <option value="Hygiene">Hygiene</option>

              <option value="Late Meal Service">Late Meal Service</option>

              <option value="Other">Other</option>

            </select>

          </div>


          {/* Complaint Description */}

          <div className="input-group">

            <label>Describe Your Complaint</label>

            <textarea
              placeholder="Explain your problem here..."
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows="5"
              maxLength="500"
            />

            <small>
              {description.length}/500 characters
            </small>

          </div>


          {/* Anonymous Option */}

          <div className="anonymous-option">

            <input
              type="checkbox"
              id="anonymous"
              checked={anonymous}
              onChange={(event) => setAnonymous(event.target.checked)}
            />

            <label htmlFor="anonymous">
              Submit this complaint anonymously
            </label>

          </div>


          <p className="anonymous-info">

            {anonymous
              ? "Your identity will be hidden from the admin in the complaint view."
              : "Your student identity will be visible to the admin."}

          </p>


          {/* Messages */}

          {error && (
            <p className="error-message">{error}</p>
          )}

          {success && (
            <p className="success-message">{success}</p>
          )}


          {/* Submit Button */}

          <button type="submit" className="complaint-submit-btn">

            <Send size={17} />

            Submit Complaint

          </button>

        </form>

      </div>
       <div className="complaint-history">

        <h2>My Complaint History</h2>

        {complaints.map((item) => (

            <div className="history-card" key={item.id}>

            <div className="history-top">

                <h3>{item.category}</h3>

                <span className={`status ${item.status.toLowerCase().replace(" ", "-")}`}>
                {item.status}
                </span>

            </div>

            <p>{item.description}</p>

            <small>
                {item.anonymous ? "Anonymous Complaint" : "Identified Complaint"}
            </small>

            </div>

        ))}

        </div>

    </div>

  );

}

export default Complaints;