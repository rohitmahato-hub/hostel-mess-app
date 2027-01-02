import { useState } from "react";
import { Plus, Trash2, Pencil } from "lucide-react";

function ManageMeals() {

  // Initial meal data
  const [meals, setMeals] = useState([
    {
      id: 1,
      type: "Breakfast",
      name: "Poha, Bread & Tea",
      time: "7:30 AM - 9:00 AM"
    },
    {
      id: 2,
      type: "Lunch",
      name: "Rice, Dal & Paneer",
      time: "12:30 PM - 2:00 PM"
    },
    {
      id: 3,
      type: "Dinner",
      name: "Roti, Sabzi & Rice",
      time: "7:30 PM - 9:00 PM"
    }
  ]);

  const [mealType, setMealType] = useState("Breakfast");
  const [mealName, setMealName] = useState("");
  const [mealTime, setMealTime] = useState("");

  const [editingId, setEditingId] = useState(null);

  // Add or update meal
  function handleSubmit(event) {

    event.preventDefault();

    if (!mealName.trim() || !mealTime.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    if (editingId !== null) {

      setMeals((previousMeals) =>
        previousMeals.map((meal) =>
          meal.id === editingId
            ? {
                ...meal,
                type: mealType,
                name: mealName,
                time: mealTime
              }
            : meal
        )
      );

      setEditingId(null);

    } else {

      const newMeal = {
        id: Date.now(),
        type: mealType,
        name: mealName,
        time: mealTime
      };

      setMeals((previousMeals) => [
        ...previousMeals,
        newMeal
      ]);

    }

    setMealName("");
    setMealTime("");
    setMealType("Breakfast");
  }

  // Edit meal
  function handleEdit(meal) {

    setEditingId(meal.id);
    setMealType(meal.type);
    setMealName(meal.name);
    setMealTime(meal.time);

  }

  // Delete meal
  function handleDelete(id) {

    setMeals((previousMeals) =>
      previousMeals.filter((meal) => meal.id !== id)
    );

  }

  return (

    <div className="manage-meals-page">

      <div className="page-header">

        <div>
          <h1>Manage Meals 🍽️</h1>
          <p>Add, update and manage your daily mess menu.</p>
        </div>

      </div>

      {/* Meal Form */}

      <div className="meal-form-card">

        <h2>
          {editingId !== null ? "Update Meal" : "Add New Meal"}
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="input-group">

            <label>Meal Type</label>

            <select
              value={mealType}
              onChange={(event) => setMealType(event.target.value)}
            >
              <option>Breakfast</option>
              <option>Lunch</option>
              <option>Dinner</option>
            </select>

          </div>

          <div className="input-group">

            <label>Meal Name</label>

            <input
              type="text"
              placeholder="Enter meal name"
              value={mealName}
              onChange={(event) => setMealName(event.target.value)}
            />

          </div>

          <div className="input-group">

            <label>Meal Timing</label>

            <input
              type="text"
              placeholder="Example: 7:30 AM - 9:00 AM"
              value={mealTime}
              onChange={(event) => setMealTime(event.target.value)}
            />

          </div>

          <button type="submit" className="primary-btn">

            <Plus size={18} />

            {editingId !== null ? "Update Meal" : "Add Meal"}

          </button>

        </form>

      </div>

      {/* Meal List */}

      <div className="meal-list-section">

        <h2>Current Meal Schedule</h2>

        <div className="admin-meal-list">

          {meals.map((meal) => (

            <div className="admin-meal-card" key={meal.id}>

              <div>

                <span className="meal-type">
                  {meal.type}
                </span>

                <h3>{meal.name}</h3>

                <p>{meal.time}</p>

              </div>

              <div className="meal-actions">

                <button onClick={() => handleEdit(meal)}>
                  <Pencil size={18} />
                </button>

                <button onClick={() => handleDelete(meal.id)}>
                  <Trash2 size={18} />
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>

  );

}

export default ManageMeals;