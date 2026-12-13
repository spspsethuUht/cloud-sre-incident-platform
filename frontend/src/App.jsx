import { useState, useEffect } from "react";
import axios from "axios";

function App() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [severity, setSeverity] = useState("");
  const [status, setStatus] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [incidents, setIncidents] = useState([]);

const loadIncidents = async () => {

  try {

    const response =
      await axios.get(
        "http://localhost:8080/api/incidents"
      );
    console.log("API Response:", response.data);
    setIncidents(response.data);

  } catch (error) {

    console.error(error);

  }
};

useEffect(() => {

  loadIncidents();

}, []);


  const createIncident = async (e) => {
    e.preventDefault();

    const incident = {
      title,
      description,
      severity,
      status,
      assignedTo
    };

    try {

      const response = await axios.post(
        "http://localhost:8080/api/incidents",
        incident
      );

      console.log(response.data);

      alert("Incident Created Successfully");
       loadIncidents();
      setTitle("");
      setDescription("");
      setSeverity("");
      setStatus("");
      setAssignedTo("");

    } catch (error) {

      console.error(error);

      alert("Error Creating Incident");
    }
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Cloud SRE Incident Platform</h1>

      <h2>Create Incident</h2>

      <form onSubmit={createIncident}>

        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <br /><br />

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <br /><br />

        <input
          type="text"
          placeholder="Severity"
          value={severity}
          onChange={(e) => setSeverity(e.target.value)}
        />

        <br /><br />

        <input
          type="text"
          placeholder="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        />

        <br /><br />

        <input
          type="text"
          placeholder="Assigned To"
          value={assignedTo}
          onChange={(e) => setAssignedTo(e.target.value)}
        />

        <br /><br />

        <button type="submit">
          Create Incident
        </button>

      </form>

<hr />

<h2>Incident List</h2>
<h3>Total Incidents: {incidents.length}</h3>
<table border="1" cellPadding="10">

  <thead>

    <tr>
      <th>ID</th>
      <th>Title</th>
      <th>Severity</th>
      <th>Status</th>
      <th>Assigned To</th>
    </tr>

  </thead>

  <tbody>

    {incidents.map((incident) => (

      <tr key={incident.id}>

        <td>{incident.id}</td>

        <td>{incident.title}</td>

        <td>{incident.severity}</td>

        <td>{incident.status}</td>

        <td>{incident.assignedTo}</td>

      </tr>

    ))}

  </tbody>

</table>



    </div>
  );
}

export default App;
