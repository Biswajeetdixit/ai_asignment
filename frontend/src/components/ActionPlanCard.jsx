export default function ActionPlanCard({ result }) {
  const sections = {
    goal: "",
    steps: [],
    plan: [],
    first: ""
  };

  let current = "";

  result.split("\n").forEach((line) => {
    if (line.includes("Goal")) current = "goal";
    else if (line.includes("Steps")) current = "steps";
    else if (line.includes("3-Day Plan")) current = "plan";
    else if (line.includes("First Action")) current = "first";
    else if (current === "goal") sections.goal += line;
    else if (current === "steps" && line.trim())
      sections.steps.push(line);
    else if (current === "plan" && line.trim())
      sections.plan.push(line);
    else if (current === "first") sections.first += line;
  });

  return (
    <div style={{
      marginTop: "25px",
      padding: "25px",
      borderRadius: "14px",
      background: "#ffffff",
      boxShadow: "0 4px 20px rgba(0,0,0,0.08)"
    }}>
      
      <h2 style={{ marginBottom: "10px" }}>🚀 Your Action Plan</h2>

      {/* 🎯 Goal */}
      <div>
        <h3>🎯 Goal</h3>
        <p style={{ fontSize: "16px" }}>{sections.goal}</p>
      </div>

      {/* 🪜 Steps */}
      <div style={{ marginTop: "20px" }}>
        <h3>🪜 Steps</h3>
        {sections.steps.map((step, i) => (
          <div key={i} style={{
            padding: "10px",
            marginTop: "8px",
            borderRadius: "8px",
            background: "#f5f5f5"
          }}>
            {step}
          </div>
        ))}
      </div>

      {/* 📅 Plan */}
      <div style={{ marginTop: "20px" }}>
        <h3>📅 3-Day Plan</h3>
        {sections.plan.map((day, i) => (
          <div key={i} style={{
            padding: "10px",
            marginTop: "8px",
            borderLeft: "4px solid black",
            background: "#fafafa"
          }}>
            {day}
          </div>
        ))}
      </div>

      {/* ⚡ First Action */}
      <div style={{
        marginTop: "25px",
        padding: "15px",
        background: "#000",
        color: "#fff",
        borderRadius: "10px"
      }}>
        <h3>⚡ Start Now</h3>
        <p>{sections.first}</p>
      </div>

    </div>
  );
}