import { useState } from "react";
import InputBox from "../components/InputBox";
import ActionPlanCard from "../components/ActionPlanCard";
import Loader from "../components/Loader";
import { generatePlan } from "../services/api";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const handleGenerate = async (text) => {
    setLoading(true);
    try {
      const res = await generatePlan(text);
      setResult(res);
    } catch (err) {
      console.error(err);
      setResult("Something went wrong. Try again.");
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>
      
      <h1 style={{ textAlign: "center" }}>
        Curiosity → Action 🚀
      </h1>

      <InputBox onGenerate={handleGenerate} />

      {loading && <Loader />}

      {result && (
        <>
          <ActionPlanCard result={result} />

          {/* 🔥 WOW Feature Button */}
          <button
            style={{
              marginTop: "15px",
              padding: "12px 16px",
              background: "#000",
              color: "#fff",
              borderRadius: "10px",
              border: "none",
              cursor: "pointer",
              width: "100%"
            }}
            onClick={() => {
              // Extract first action (simple logic)
              const firstAction = result.split("First")[1] || "Start now!";
              alert(firstAction);
            }}
          >
            Start First Action ⚡
          </button>
        </>
      )}
      
    </div>
  );
}