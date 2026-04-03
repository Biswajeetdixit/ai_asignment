import { useState } from "react";

export default function InputBox({ onGenerate }) {
  const [text, setText] = useState("");

  return (
    <div>
      <textarea
        rows="5"
        placeholder="Paste idea / link / topic..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ width: "100%", padding: "10px" }}
      />
      <button onClick={() => onGenerate(text)} style={{ marginTop: "10px" }}>
        Generate Plan
      </button>
    </div>
  );
}