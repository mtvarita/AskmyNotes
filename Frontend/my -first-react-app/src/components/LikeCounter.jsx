import { useState } from "react";

function LikeCounter() {
  const [likes, setLikes] = useState(0);

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Like Button Application</h1>

      <h2>Likes: {likes}</h2>

      <button onClick={() => setLikes(likes + 1)}>Like</button>

      <button
        style={{ marginLeft: "10px" }}
        onClick={() => setLikes(0)}
      >
        Reset
      </button>
    </div>
  );
}

export default LikeCounter;