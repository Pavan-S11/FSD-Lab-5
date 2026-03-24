import { useState, useEffect } from "react";

function App() {
  // --- LAB 5: Task App State ---
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");

  // --- LAB 6: Notification + Install State ---
  const [permission, setPermission] = useState(Notification.permission);
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  // Capture the install prompt event
  useEffect(() => {
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    });
  }, []);

  // --- LAB 5: Task Functions ---
  const addTask = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setTasks([...tasks, { id: Date.now(), text, done: false }]);
    setText("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const startEdit = (id) => {
    const value = prompt("Edit task:");
    if (value !== null && value.trim()) {
      setTasks(tasks.map((t) => (t.id === id ? { ...t, text: value } : t)));
    }
  };

  // --- LAB 6: Notification Permission ---
  const requestNotificationPermission = async () => {
    if (!("Notification" in window)) {
      alert("This browser does not support notifications.");
      return;
    }
    const status = await Notification.requestPermission();
    setPermission(status);
  };

  // --- LAB 6: PWA Install ---
  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        console.log("User installed the PWA");
      }
      setDeferredPrompt(null);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif", maxWidth: "500px", margin: "0 auto" }}>
      <h2>✅ Task App (PWA + Notifications)</h2>

      {/* --- LAB 6: Install Button --- */}
      {deferredPrompt && (
        <div style={{ padding: "15px", background: "#e0f7fa", borderRadius: "8px", marginBottom: "16px" }}>
          <p>Install this app to your desktop!</p>
          <button
            onClick={handleInstallClick}
            style={{ padding: "10px", background: "#00838f", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}
          >
            📲 Install App
          </button>
        </div>
      )}

      {/* --- LAB 6: Notification Permission --- */}
      <div style={{ padding: "15px", background: "#f4f4f4", borderRadius: "8px", marginBottom: "16px" }}>
        <p><strong>Notification Status:</strong> {permission}</p>
        {permission !== "granted" && (
          <button
            onClick={requestNotificationPermission}
            style={{ padding: "10px", background: "blue", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}
          >
            🔔 Enable Notifications
          </button>
        )}
        {permission === "granted" && <p style={{ color: "green" }}>✅ Notifications are enabled!</p>}
      </div>

      {/* --- LAB 5: Task Form --- */}
      <form onSubmit={addTask}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add task"
          style={{ padding: "8px", marginRight: "8px", width: "70%" }}
        />
        <button style={{ padding: "8px 16px" }}>Add</button>
      </form>

      {/* --- LAB 5: Task List --- */}
      <ul style={{ paddingLeft: "0", marginTop: "16px", listStyle: "none" }}>
        {tasks.map((task) => (
          <li key={task.id} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleTask(task.id)}
            />
            <span style={{ textDecoration: task.done ? "line-through" : "none", flex: 1 }}>
              {task.text}
            </span>
            <button onClick={() => startEdit(task.id)}>✏️ Edit</button>
            <button onClick={() => deleteTask(task.id)}>🗑️ Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;