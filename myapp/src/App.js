import React, { useState } from "react";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState("student");
  const [studentName, setStudentName] = useState("");
  const [password, setPassword] = useState("");

  const [projects, setProjects] = useState([
    { id: 1, name: "AI Chatbot", feedback: [], ratings: [], members: [], progress: 50 },
    { id: 2, name: "Portfolio Website", feedback: [], ratings: [], members: [], progress: 70 },
  ]);

  const [announcements, setAnnouncements] = useState([
    "🚀 Welcome to Peer Review Week!",
    "🕓 Submit your project by Friday.",
  ]);

  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [newFeedback, setNewFeedback] = useState("");
  const [newAnnouncement, setNewAnnouncement] = useState("");

  // 🎓 Login Function
  const handleLogin = () => {
    if (studentName.trim() === "" || password.trim() === "") {
      alert("Please enter both name and password!");
      return;
    }
    // role is "student" | "teacher" | "mentor"
    setUser({ name: studentName, role: role.toLowerCase() });
  };

  // 🚪 Logout
  const handleLogout = () => {
    setUser(null);
    setStudentName("");
    setPassword("");
  };

  // 📢 Add Announcement (Teacher)
  const handleAnnouncement = () => {
    if (newAnnouncement.trim()) {
      setAnnouncements([...announcements, newAnnouncement]);
      setNewAnnouncement("");
    }
  };

  // 🧠 Add Project (Teacher)
  const handleAddProject = () => {
    const name = prompt("Enter project name:");
    if (name) {
      setProjects([
        ...projects,
        { id: Date.now(), name, feedback: [], ratings: [], members: [], progress: 0 },
      ]);
    }
  };

  // 📊 Update Progress (Teacher)
  const handleProgress = (id) => {
    const newProgress = parseInt(prompt("Enter project progress % (0–100):"));
    if (!isNaN(newProgress) && newProgress >= 0 && newProgress <= 100) {
      setProjects(
        projects.map((p) => (p.id === id ? { ...p, progress: newProgress } : p))
      );
    }
  };

  // 💬 Feedback (Student)
  const handleFeedback = (id) => {
    if (!newFeedback.trim()) return;
    setProjects(
      projects.map((p) =>
        p.id === id
          ? { ...p, feedback: [...p.feedback, `${user.name}: ${newFeedback}`] }
          : p
      )
    );
    setNewFeedback("");
  };

  // ⭐ Rating
  const handleRating = (id, stars) => {
    setProjects(
      projects.map((p) =>
        p.id === id ? { ...p, ratings: [...p.ratings, stars] } : p
      )
    );
  };

  // 👥 Join Project
  const handleJoinProject = (id) => {
    setProjects(
      projects.map((p) =>
        p.id === id && !p.members.includes(user.name)
          ? { ...p, members: [...p.members, user.name] }
          : p
      )
    );
  };

  // 💭 Chat
  const handleSendMessage = () => {
    if (chatInput.trim()) {
      setChatMessages([...chatMessages, `${user.name}: ${chatInput}`]);
      setChatInput("");
    }
  };

  const avgRating = (r) =>
    r.length ? (r.reduce((a, b) => a + b, 0) / r.length).toFixed(1) : "No ratings yet";

  // 🧭 LOGIN PAGE (when user is null)
  if (!user) {
    return (
      <div className="loginPage">
        <div className="loginBox">
          <h1 className="loginTitle">🎓 EduConnect</h1>
          <select
            className="select"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
            <option value="mentor">Peer Mentor</option>
          </select>
          <input
            className="input"
            type="text"
            placeholder="Enter your name"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
          />
          <input
            className="input"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="button" onClick={handleLogin}>
            Login
          </button>
        </div>
      </div>
    );
  }

  // 🧑‍🏫 TEACHER DASHBOARD
  if (user.role === "teacher") {
    return (
      <div className="teacherPage">
        <div className="navbar">
          <h2>👩‍🏫 Teacher Dashboard</h2>
          <button className="logoutBtn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <div className="card">
          <h3>📢 Announcements</h3>
          <ul className="announcementsList">
            {announcements.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
          <input
            className="input"
            placeholder="Add new announcement..."
            value={newAnnouncement}
            onChange={(e) => setNewAnnouncement(e.target.value)}
          />
          <button className="button" onClick={handleAnnouncement}>
            Post
          </button>
        </div>

        <div className="card">
          <h3>📊 Manage Projects</h3>
          <button className="button" onClick={handleAddProject}>
            ➕ Add Project
          </button>
          {projects.map((p) => (
            <div key={p.id} className="projectBox">
              <strong>{p.name}</strong>
              <p>
                🧾 Feedbacks: {p.feedback.length} | ⭐ Avg Rating:{" "}
                {avgRating(p.ratings)} | 👥 Members: {p.members.length}
              </p>
              <p>Progress: {p.progress}%</p>
              <div className="progressOuter">
                <div
                  className="progressInner"
                  style={{ width: `${p.progress}%` }}
                />
              </div>
              <button
                className="smallButton"
                onClick={() => handleProgress(p.id)}
              >
                ✏️ Update Progress
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 👥 PEER MENTOR DASHBOARD
  if (user.role === "mentor") {
    return (
      <div className="mentorPage">
        <div className="navbar">
          <h2>👥 Peer Mentor Dashboard - {user.name}</h2>
          <button className="logoutBtn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <div className="card">
          <h3>🤝 Your Role as Peer Mentor</h3>
          <p className="mentorDescription">
            You're the <strong>friendly bridge</strong> between teacher
            expectations and student learning – making feedback approachable,
            catching mistakes early, and building a collaborative community.
          </p>
        </div>

        <div className="card">
          <h3>💬 Make Feedback Approachable</h3>
          <p>
            Students hesitate to ask teachers "silly" questions. Give feedback
            in a comfortable, less intimidating tone.
          </p>
          <div className="projectBox">
            <strong>Recent Feedback Given:</strong>
            <ul>
              <li>
                "Try breaking this into smaller functions – like unpacking an
                overstuffed suitcase!"
              </li>
              <li>
                "This logic works, but let's make it more readable for your
                teammates."
              </li>
            </ul>
          </div>
        </div>

        <div className="card">
          <h3>🌉 Translate Teacher Expectations</h3>
          <p>
            <strong>Teacher says:</strong> "Improve code modularity" →{" "}
            <strong>You say:</strong> "Break this into functions so it doesn't
            look like an overstuffed suitcase."
          </p>
          <div className="buttonGroup">
            <button className="smallButton">View Translation Guide</button>
            <button className="smallButton">Quick Feedback Templates</button>
          </div>
        </div>

        <div className="card">
          <h3>🔍 Catch Mistakes Early</h3>
          <p>
            Review projects <em>before</em> teacher submission to fix basic
            errors, clean formatting, and spot logic issues.
          </p>
          <div className="projectBox">
            <h4>Pending Reviews (3)</h4>
            <p>
              <strong>John Doe - AI Chatbot</strong> | Progress: 60% | Issues:
              Formatting, Logic
            </p>
            <button className="smallButton">Start Review</button>
            <button className="smallButton">Quick Fixes Guide</button>
          </div>
        </div>

        <div className="card">
          <h3>🚀 Encourage Skill Development</h3>
          <p>
            Help students understand <strong>why</strong> improvements matter,
            boosting critical thinking and confidence.
          </p>
          <ul>
            <li>Explain the reasoning behind suggestions</li>
            <li>Share "tricks of the trade"</li>
            <li>Build deeper understanding</li>
          </ul>
        </div>

        <div className="card">
          <h3>🎯 Personalized Guidance</h3>
          <p>
            Give detailed, student-focused help that teachers might not have
            time for:
          </p>
          <ul>
            <li>Code-level suggestions</li>
            <li>Design tips</li>
            <li>Concept clarifications</li>
          </ul>
          <div className="buttonGroup">
            <button className="smallButton">My Mentees (12)</button>
            <button className="smallButton">Schedule 1:1</button>
          </div>
        </div>

        <div className="card">
          <h3>🌱 Build Learning Community</h3>
          <p>Turn competition into collaboration:</p>
          <ul>
            <li>Host code review sessions</li>
            <li>Create study groups</li>
            <li>Share resources</li>
          </ul>
          <button className="button fullWidthButton">
            🚀 Launch Group Session
          </button>
        </div>

        <div className="card">
          <h3>📈 Impact Stats</h3>
          <div className="statsGrid">
            <div className="statBox">
              <h4>45</h4>
              <p>Projects Reviewed</p>
            </div>
            <div className="statBox">
              <h4>23</h4>
              <p>Students Helped</p>
            </div>
            <div className="statBox">
              <h4>92%</h4>
              <p>Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 👩‍🎓 STUDENT DASHBOARD
  if (user.role === "student") {
    return (
      <div className="studentPage">
        <div className="navbar">
          <h2>👩‍🎓 Welcome, {user.name}</h2>
          <button className="logoutBtn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        {/* 🔔 Announcements */}
        <div className="card">
          <h3>🔔 Announcements</h3>
          <ul className="announcementsList">
            {announcements.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </div>

        {/* 📌 Quick Overview */}
        <div className="card">
          <h3>📌 Today’s Overview</h3>
          <p>✅ Active projects: {projects.length}</p>
          <p>💬 Total chat messages: {chatMessages.length}</p>
          <p>📁 Pending assignments: 2</p>
        </div>

        {/* 📚 Assignments (static demo) */}
        <div className="card">
          <h3>📚 Assignments</h3>

          <div className="projectBox">
            <h4>OS Lab Report</h4>
            <p>Due: Tomorrow, 11:59 PM</p>
            <p>Status: Not submitted</p>
            <button className="smallButton">⬆️ Upload Assignment</button>
          </div>

          <div className="projectBox">
            <h4>AI Chatbot Milestone 1</h4>
            <p>Due: In 3 days</p>
            <p>Status: Draft saved</p>
            <button className="smallButton">✏️ Continue Draft</button>
          </div>
        </div>

        {/* 💻 Projects */}
        <div className="card">
          <h3>💻 Projects</h3>
          {projects.map((p) => (
            <div key={p.id} className="projectBox">
              <h4>{p.name}</h4>
              <p>👥 Members: {p.members.join(", ") || "None yet"}</p>
              <button
                className="smallButton"
                onClick={() => handleJoinProject(p.id)}
              >
                Join
              </button>
              <p>⭐ Average Rating: {avgRating(p.ratings)}</p>

              <div className="ratingStars">
                Rate: {[1, 2, 3, 4, 5].map((s) => (
                  <span
                    key={s}
                    className={`star ${
                      p.ratings.includes(s) ? "active" : ""
                    }`}
                    onClick={() => handleRating(p.id, s)}
                  >
                    ★
                  </span>
                ))}
              </div>

              <input
                className="input"
                placeholder="Write feedback..."
                value={newFeedback}
                onChange={(e) => setNewFeedback(e.target.value)}
              />
              <button
                className="smallButton"
                onClick={() => handleFeedback(p.id)}
              >
                Submit Feedback
              </button>

              <ul className="feedbackList">
                {p.feedback.map((f, i) => (
                  <li key={i}>💬 {f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 📊 Progress */}
        <div className="card">
          <h3>📊 Your Progress</h3>
          {projects.map((p) => (
            <div key={p.id} className="projectBox">
              <strong>{p.name}</strong>
              <p>Progress: {p.progress}%</p>
              <div className="progressOuter">
                <div
                  className="progressInner"
                  style={{ width: `${p.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* 💬 Collaboration Chat */}
        <div className="card">
          <h3>💬 Collaboration Chat</h3>
          <div className="chatBox">
            {chatMessages.map((m, i) => (
              <div key={i} className="chatMessage">
                {m}
              </div>
            ))}
          </div>
          <input
            className="input"
            placeholder="Type message..."
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
          />
          <button className="button" onClick={handleSendMessage}>
            Send
          </button>
        </div>
      </div>
    );
  }

  // Fallback (should normally never hit)
  return <div>Unknown role</div>;
}

export default App;
