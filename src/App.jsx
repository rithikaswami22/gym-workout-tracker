import { useState } from "react";

const workoutData = {
  A: {
    label: "Workout A",
    subtitle: "Push & Core",
    color: "#E8FF47",
    accent: "#1a1a1a",
    exercises: [
      {
        id: "a1", name: "Goblet Squat", sets: 3, reps: "10–12",
        muscles: "Quads, Glutes", rest: "60s",
        tip: "Hold a dumbbell at chest height. Keep chest tall, push knees out.",
        icon: "🏋️"
      },
      {
        id: "a2", name: "Push-Up", sets: 3, reps: "8–12",
        muscles: "Chest, Shoulders, Triceps", rest: "60s",
        tip: "Start on knees if needed. Keep body in a straight line from head to hips.",
        icon: "💪"
      },
      {
        id: "a3", name: "Dumbbell Shoulder Press", sets: 3, reps: "10–12",
        muscles: "Shoulders, Triceps", rest: "60s",
        tip: "Press straight up, don't flare elbows. Control the way down.",
        icon: "🔼"
      },
      {
        id: "a4", name: "Plank Hold", sets: 3, reps: "20–30s",
        muscles: "Core, Abs", rest: "45s",
        tip: "Squeeze glutes and abs. Don't let hips sag or pike up.",
        icon: "⬛"
      },
      {
        id: "a5", name: "Tricep Dips (Chair)", sets: 3, reps: "8–10",
        muscles: "Triceps, Chest", rest: "60s",
        tip: "Hands shoulder-width on a stable chair. Lower until elbows hit 90°.",
        icon: "🪑"
      },
    ]
  },
  B: {
    label: "Workout B",
    subtitle: "Pull & Legs",
    color: "#47C8FF",
    accent: "#1a1a1a",
    exercises: [
      {
        id: "b1", name: "Dumbbell Romanian Deadlift", sets: 3, reps: "10–12",
        muscles: "Hamstrings, Glutes", rest: "60s",
        tip: "Hinge at the hips, not the waist. Feel a stretch in the hamstrings.",
        icon: "⚡"
      },
      {
        id: "b2", name: "Dumbbell Row", sets: 3, reps: "10–12",
        muscles: "Back, Biceps", rest: "60s",
        tip: "Brace on a bench. Pull elbow to hip, squeeze back at the top.",
        icon: "🎯"
      },
      {
        id: "b3", name: "Reverse Lunge", sets: 3, reps: "10 each leg",
        muscles: "Quads, Glutes, Balance", rest: "60s",
        tip: "Step back, lower until front thigh is parallel. Keep torso upright.",
        icon: "🦵"
      },
      {
        id: "b4", name: "Bicep Curl", sets: 3, reps: "10–12",
        muscles: "Biceps", rest: "45s",
        tip: "Don't swing. Curl with control, hold at top, lower slowly (3s down).",
        icon: "💪"
      },
      {
        id: "b5", name: "Dead Bug", sets: 3, reps: "8 each side",
        muscles: "Deep Core, Stability", rest: "45s",
        tip: "Press lower back into floor. Extend opposite arm and leg slowly.",
        icon: "🐛"
      },
    ]
  }
};

const weekSchedule = [
  { day: "Mon", workout: "A", label: "Workout A" },
  { day: "Tue", workout: "rest", label: "Rest" },
  { day: "Wed", workout: "B", label: "Workout B" },
  { day: "Thu", workout: "rest", label: "Rest" },
  { day: "Fri", workout: "A", label: "Workout A" },
  { day: "Sat", workout: "rest", label: "Rest" },
  { day: "Sun", workout: "rest", label: "Rest" },
];

function App() {
  const [activeTab, setActiveTab] = useState("A");
  const [completed, setCompleted] = useState({});
  const [expandedTip, setExpandedTip] = useState(null);

  const workout = workoutData[activeTab];

  const toggleSet = (exerciseId, setNum) => {
    const key = `${exerciseId}-${setNum}`;
    setCompleted(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const totalSets = workout.exercises.reduce((acc, ex) => acc + ex.sets, 0);
  const doneSets = workout.exercises.reduce((acc, ex) =>
    acc + [...Array(ex.sets)].filter((_, i) => completed[`${ex.id}-${i}`]).length, 0
  );
  const progress = Math.round((doneSets / totalSets) * 100);

  const resetWorkout = () => {
    const keysToReset = workout.exercises.flatMap(ex =>
      [...Array(ex.sets)].map((_, i) => `${ex.id}-${i}`)
    );
    setCompleted(prev => {
      const next = { ...prev };
      keysToReset.forEach(k => delete next[k]);
      return next;
    });
  };

  return (
    <div style={{
      fontFamily: "'DM Mono', 'Courier New', monospace",
      background: "#0f0f0f",
      minHeight: "100vh",
      color: "#f0f0f0",
      padding: "24px 16px",
      boxSizing: "border-box"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Space+Grotesk:wght@700;800&display=swap');
        * { box-sizing: border-box; }
        .set-btn {
          width: 38px; height: 38px; border-radius: 50%;
          border: 2px solid #333; background: transparent;
          color: #888; font-size: 13px; cursor: pointer;
          transition: all 0.15s; display: flex; align-items: center; justify-content: center;
          font-family: 'DM Mono', monospace;
        }
        .set-btn:hover { border-color: #666; color: #ddd; }
        .set-btn.done { border-color: var(--accent); background: var(--accent); color: #111; }
        .tab-btn {
          padding: 10px 28px; border-radius: 6px; border: 2px solid #333;
          background: transparent; color: #666; cursor: pointer;
          font-family: 'DM Mono', monospace; font-size: 14px; letter-spacing: 0.05em;
          transition: all 0.2s;
        }
        .tab-btn.active { border-color: var(--accent); background: var(--accent); color: #111; font-weight: 500; }
        .tab-btn:hover:not(.active) { border-color: #555; color: #ccc; }
        .ex-card {
          background: #1a1a1a; border: 1px solid #2a2a2a;
          border-radius: 12px; padding: 18px;
          transition: border-color 0.2s; margin-bottom: 12px;
        }
        .ex-card:hover { border-color: #3a3a3a; }
        .tip-btn {
          background: none; border: 1px solid #2d2d2d; border-radius: 4px;
          color: #666; font-size: 11px; cursor: pointer; padding: 3px 8px;
          font-family: 'DM Mono', monospace; letter-spacing: 0.05em;
          transition: all 0.15s;
        }
        .tip-btn:hover { border-color: #555; color: #aaa; }
        .tip-btn.open { border-color: var(--accent); color: var(--accent); }
        .day-pill {
          padding: 8px 10px; border-radius: 8px; text-align: center;
          font-size: 12px; line-height: 1.4; min-width: 48px;
        }
        .progress-bar-bg {
          height: 6px; background: #2a2a2a; border-radius: 3px; overflow: hidden;
        }
        .progress-bar-fill {
          height: 100%; border-radius: 3px;
          background: var(--accent);
          transition: width 0.4s ease;
        }
        .reset-btn {
          background: none; border: 1px solid #2a2a2a; color: #555;
          padding: 6px 14px; border-radius: 6px; font-family: 'DM Mono', monospace;
          font-size: 12px; cursor: pointer; letter-spacing: 0.05em; transition: all 0.15s;
        }
        .reset-btn:hover { border-color: #555; color: #aaa; }
      `}</style>

      <div style={{ maxWidth: 560, margin: "0 auto", "--accent": workout.color }}>

        {/* Header */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontSize: 11, letterSpacing: "0.2em", color: "#555", marginBottom: 6, textTransform: "uppercase" }}>
            Beginner Strength Plan
          </div>
          <h1 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(26px, 6vw, 38px)", fontWeight: 800,
            lineHeight: 1.1, margin: 0,
            color: "#f0f0f0"
          }}>
            Build Muscle.<br />
            <span style={{ color: workout.color }}>Start Strong.</span>
          </h1>
          <p style={{ color: "#555", fontSize: 13, marginTop: 10, lineHeight: 1.5 }}>
            3 days/week · Alternating A/B · Bodyweight + Dumbbells
          </p>
        </div>

        {/* Weekly Schedule */}
        <div style={{ background: "#161616", borderRadius: 12, padding: 16, marginBottom: 24, border: "1px solid #222" }}>
          <div style={{ fontSize: 11, letterSpacing: "0.15em", color: "#444", marginBottom: 12, textTransform: "uppercase" }}>
            Weekly Schedule
          </div>
          <div style={{ display: "flex", gap: 6, justifyContent: "space-between" }}>
            {weekSchedule.map(({ day, workout: w, label }) => (
              <div key={day} className="day-pill" style={{
                background: w === "rest" ? "#1a1a1a" : (w === "A" ? "#E8FF4722" : "#47C8FF22"),
                border: `1px solid ${w === "rest" ? "#222" : (w === "A" ? "#E8FF4755" : "#47C8FF55")}`,
                color: w === "rest" ? "#444" : (w === "A" ? "#E8FF47" : "#47C8FF"),
                flex: 1
              }}>
                <div style={{ fontWeight: 500 }}>{day}</div>
                <div style={{ fontSize: 10 }}>{w === "rest" ? "—" : w}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 10, marginBottom: 20, "--accent": workout.color }}>
          {["A", "B"].map(tab => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
              style={{ "--accent": workoutData[tab].color }}
            >
              {workoutData[tab].label}
              <span style={{ fontSize: 11, marginLeft: 6, opacity: 0.7 }}>{workoutData[tab].subtitle}</span>
            </button>
          ))}
        </div>

        {/* Progress */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ fontSize: 12, color: "#555" }}>
              {doneSets}/{totalSets} sets completed
            </span>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              {progress === 100 && (
                <span style={{ fontSize: 12, color: workout.color }}>✓ Done!</span>
              )}
              <button className="reset-btn" onClick={resetWorkout}>Reset</button>
            </div>
          </div>
          <div className="progress-bar-bg" style={{ "--accent": workout.color }}>
            <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Exercise Cards */}
        <div>
          {workout.exercises.map((ex, idx) => {
            const allDone = [...Array(ex.sets)].every((_, i) => completed[`${ex.id}-${i}`]);
            const tipOpen = expandedTip === ex.id;
            return (
              <div key={ex.id} className="ex-card" style={{
                "--accent": workout.color,
                borderColor: allDone ? `${workout.color}44` : undefined
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                      <span style={{ fontSize: 18 }}>{ex.icon}</span>
                      <span style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: 16, fontWeight: 700,
                        color: allDone ? workout.color : "#f0f0f0",
                        transition: "color 0.2s"
                      }}>
                        {ex.name}
                      </span>
                    </div>
                    <div style={{ fontSize: 11, color: "#555", letterSpacing: "0.05em" }}>
                      {ex.muscles}
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 13, color: workout.color }}>{ex.sets} × {ex.reps}</div>
                    <div style={{ fontSize: 11, color: "#444", marginTop: 2 }}>rest {ex.rest}</div>
                  </div>
                </div>

                {/* Set buttons */}
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: tipOpen ? 12 : 0 }}>
                  <span style={{ fontSize: 11, color: "#444", marginRight: 4 }}>Sets:</span>
                  {[...Array(ex.sets)].map((_, i) => (
                    <button
                      key={i}
                      className={`set-btn ${completed[`${ex.id}-${i}`] ? "done" : ""}`}
                      onClick={() => toggleSet(ex.id, i)}
                      style={{ "--accent": workout.color }}
                    >
                      {completed[`${ex.id}-${i}`] ? "✓" : i + 1}
                    </button>
                  ))}
                  <button
                    className={`tip-btn ${tipOpen ? "open" : ""}`}
                    style={{ marginLeft: "auto", "--accent": workout.color }}
                    onClick={() => setExpandedTip(tipOpen ? null : ex.id)}
                  >
                    {tipOpen ? "CLOSE" : "FORM TIP"}
                  </button>
                </div>

                {/* Form tip */}
                {tipOpen && (
                  <div style={{
                    background: "#111", borderRadius: 8, padding: "10px 14px",
                    borderLeft: `3px solid ${workout.color}`,
                    fontSize: 12, color: "#aaa", lineHeight: 1.6,
                    animation: "fadeIn 0.2s ease"
                  }}>
                    💡 {ex.tip}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom tips */}
        <div style={{
          marginTop: 28, background: "#161616", borderRadius: 12,
          padding: 18, border: "1px solid #222"
        }}>
          <div style={{ fontSize: 11, letterSpacing: "0.15em", color: "#444", marginBottom: 12, textTransform: "uppercase" }}>
            Beginner Notes
          </div>
          {[
            ["📈", "Progressive overload", "Add 2.5–5 lbs OR 1–2 reps each week when sets feel comfortable."],
            ["🔥", "Warm up first", "5 min of light cardio + arm circles, leg swings before each session."],
            ["😴", "Rest days matter", "Muscles grow on rest days. Sleep 7–9 hrs for best results."],
            ["🍗", "Eat for muscle", "Aim for ~0.7–1g of protein per lb of bodyweight daily."],
          ].map(([icon, title, desc]) => (
            <div key={title} style={{ display: "flex", gap: 12, marginBottom: 10, alignItems: "flex-start" }}>
              <span style={{ fontSize: 16, flexShrink: 0 }}>{icon}</span>
              <div>
                <div style={{ fontSize: 13, color: "#ccc", marginBottom: 2 }}>{title}</div>
                <div style={{ fontSize: 12, color: "#555", lineHeight: 1.5 }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 20, fontSize: 11, color: "#333" }}>
          Tap set buttons to track your reps as you go
        </div>
      </div>
    </div>
  );
}

export default App
