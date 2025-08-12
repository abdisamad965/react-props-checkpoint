import React from "react";
import PlayersList from "./PlayersList";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center", margin: "20px" }}>Football Players</h1>
      <PlayersList />
    </div>
  );
}

export default App;
