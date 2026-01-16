import { useState } from "react";
function EventCard(props) {
  return (
    <div
      style={{
        border: "2px solid #333",
        padding: "15px",
        margin: "10px",
        borderRadius: "8px",
        backgroundColor: "#f5f5f5",
      }}
    >
      <h3 style={{ color: "#2c5282" }}>{props.title}</h3>
      <p>{props.description}</p>
    </div>
  );
}

export default function App() {
  const [showMessage, setShowMessage] = useState(false);

  return (
    <div style={{ backgroundColor: "lightblue", padding: "20px" }}>
      <h1 style={{ color: "darkgreen" }}>Aberdeen Museum & Archives</h1>
      <p>Preserving local history since 1984</p>

      <button onClick={() => setShowMessage(!showMessage)}>
        Plan Your Visit
      </button>

      {showMessage && <p style={{ color: "red" }}>Hours: Mon-Fri 9AM-5PM</p>}

      <EventCard
        title="Museum Tour"
        description="Saturday 2PM - Free admission"
      />
      <EventCard
        title="New Chatbot"
        description="New Interactice tour coming in soon"
      />
    </div>
  );
}
