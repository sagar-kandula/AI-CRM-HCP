import { useState, useEffect } from "react";
import "./Home.css";
import api from "../services/api";

function Home() {
  const [doctor, setDoctor] = useState("");
  const [hospital, setHospital] = useState("");
  const [product, setProduct] = useState("");
  const [discussion, setDiscussion] = useState("");
  const [date, setDate] = useState("");

  const [chatInput, setChatInput] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const [interactions, setInteractions] = useState([]);
  const [search, setSearch] = useState("");

  // Edit States
  const [editingId, setEditingId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  // ===========================
  // Fetch All Interactions
  // ===========================
  const fetchInteractions = async () => {
    try {
      const response = await api.get("/interactions");
      setInteractions(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchInteractions();
  }, []);

  // ===========================
  // Save / Update Interaction
  // ===========================
  const saveInteraction = async () => {
    if (!doctor || !hospital || !product || !discussion || !date) {
      alert("Please fill all fields.");
      return;
    }

    try {
      let response;

      if (isEditing) {
        response = await api.put(`/interaction/${editingId}`, {
          doctor,
          hospital,
          product,
          discussion,
          interaction_date: date,
        });
      } else {
        response = await api.post("/interaction", {
          doctor,
          hospital,
          product,
          discussion,
          interaction_date: date,
        });
      }

      alert(response.data.message);

      setDoctor("");
      setHospital("");
      setProduct("");
      setDiscussion("");
      setDate("");

      setEditingId(null);
      setIsEditing(false);

      fetchInteractions();

    } catch (err) {
      console.error(err);
      alert("Operation Failed");
    }
  };

  // ===========================
  // Edit Interaction
  // ===========================
  const editInteraction = (item) => {
    setDoctor(item.doctor);
    setHospital(item.hospital);
    setProduct(item.product);
    setDiscussion(item.discussion);
    setDate(item.interaction_date);

    setEditingId(item.id);
    setIsEditing(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ===========================
  // Delete Interaction
  // ===========================
  const deleteInteraction = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this interaction?"
    );

    if (!confirmDelete) return;

    try {
      const response = await api.delete(`/interaction/${id}`);

      alert(response.data.message);

      fetchInteractions();

    } catch (err) {
      console.error(err);
      alert("Delete Failed");
    }
  };

  // ===========================
  // AI Chat
  // ===========================
  const sendToAI = async () => {
    if (!chatInput.trim()) {
      alert("Please enter interaction.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/chat", {
        user_input: chatInput,
      });

      setAiResponse(response.data.response);

    } catch (err) {
      console.error(err);
      alert("Error calling AI Backend");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
        <h1>AI CRM HCP Module</h1>
        <p className="subtitle">Log Healthcare Professional Interactions</p>

         {/* Dashboard */}
    <div className="dashboard">

      <div className="dashboard-card">
        <h3>Total Interactions</h3>
        <h1>{interactions.length}</h1>
      </div>

      <div className="dashboard-card">
        <h3>Total Doctors</h3>
        <h1>
          {[...new Set(interactions.map(item => item.doctor))].length}
        </h1>
      </div>

      <div className="dashboard-card">
        <h3>Total Hospitals</h3>
        <h1>
          {[...new Set(interactions.map(item => item.hospital))].length}
        </h1>
      </div>

    </div>
    {/* Log Interaction */}
    <div className="card">
        <h2>
            {isEditing ? "Edit Interaction" : "Log Interaction"}
            </h2>

            <input
            type="text"
            placeholder="Doctor Name"
            value={doctor}
            onChange={(e) => setDoctor(e.target.value)}
            />

            <input
            type="text"
            placeholder="Hospital"
            value={hospital}
            onChange={(e) => setHospital(e.target.value)}
            />

            <input
            type="text"
            placeholder="Products Discussed"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            />

            <textarea
            rows="5"
            placeholder="Discussion"
            value={discussion}
            onChange={(e) => setDiscussion(e.target.value)}
            />

            <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            />

            <button onClick={saveInteraction}>
            {isEditing
                ? "Update Interaction"
                : "Save Interaction"}
            </button>

        </div>

        {/* AI Assistant */}

        <div className="card">

            <h2>💬 AI Assistant</h2>

            <textarea
            rows="6"
            placeholder="Describe your interaction with the doctor..."
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            />

            <button onClick={sendToAI}>
            {loading ? "Generating..." : "Send to AI"}
            </button>

            {aiResponse && (
            <>
                <h3 style={{ marginTop: "20px" }}>
                AI Summary
                </h3>

                <textarea
                rows="10"
                readOnly
                value={aiResponse}
                />
            </>
            )}

        </div>
                {/* Saved Interactions */}

        <div className="card">

            <h2>Saved Interactions</h2>
            <input
                type="text"
                placeholder="🔍 Search by Doctor or Hospital"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <table
            width="100%"
            border="1"
            cellPadding="10"
            style={{ borderCollapse: "collapse" }}
            >
            <thead>
                <tr>
                <th>ID</th>
                <th>Doctor</th>
                <th>Hospital</th>
                <th>Product</th>
                <th>Date</th>
                <th>Action</th>
                </tr>
            </thead>

            <tbody>
                {interactions
                  .filter(
                    (item) =>
                    item.doctor.toLowerCase().includes(search.toLowerCase()) ||
                    item.hospital.toLowerCase().includes(search.toLowerCase())
                  )   
                  .map((item) => (
                    <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>{item.doctor}</td>
                        <td>{item.hospital}</td>
                        <td>{item.product}</td>
                        <td>{item.interaction_date}</td>

                    <td>
                    <button
                        onClick={() => editInteraction(item)}
                        style={{
                        background: "green",
                        color: "white",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: "5px",
                        cursor: "pointer",
                        marginRight: "8px",
                        }}
                    >
                        Edit
                    </button>

                    <button
                        onClick={() => deleteInteraction(item.id)}
                        style={{
                        background: "red",
                        color: "white",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: "5px",
                        cursor: "pointer",
                        }}
                    >
                        Delete
                    </button>
                    </td>

                </tr>
                ))}
            </tbody>

            </table>

        </div>

    </div>
);
}

export default Home;
