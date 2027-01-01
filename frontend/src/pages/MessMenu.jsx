import meals from "../data/meals";
import { Utensils } from "lucide-react";

function MessMenu() {

  return (
    <div className="menu-page">

      <div className="menu-header">
        <div>
          <h1>Weekly Mess Menu 🍽️</h1>
          <p>Explore your hostel meals for the week.</p>
        </div>

        <Utensils size={30} />
      </div>

      <div className="weekly-menu">

        {meals.map((meal) => (

          <div className="weekly-menu-card" key={meal.id}>

            <h2>{meal.day}</h2>

            <div className="menu-item">
              <span>🌅 Breakfast</span>
              <p>{meal.breakfast}</p>
              <small>7:30 AM - 9:00 AM</small>
            </div>

            <div className="menu-item">
              <span>☀️ Lunch</span>
              <p>{meal.lunch}</p>
              <small>12:30 PM - 2:00 PM</small>
            </div>

            <div className="menu-item">
              <span>🌙 Dinner</span>
              <p>{meal.dinner}</p>
              <small>7:30 PM - 9:00 PM</small>
            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default MessMenu;