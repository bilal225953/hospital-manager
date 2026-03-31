import { useEffect, useState } from "react";

function Section({ title, children }) {
  return (
    <div
      style={{
        background: "#ffffff",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "20px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
      }}
    >
      <h2 style={{ marginTop: 0 }}>{title}</h2>
      {children}
    </div>
  );
}

function App() {
  const [message, setMessage] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api")
      .then((res) => res.json())
      .then((data) => setMessage(data.message));

    fetch("http://localhost:3000/api/doctors")
      .then((res) => res.json())
      .then((data) => setDoctors(data));

    fetch("http://localhost:3000/api/patients")
      .then((res) => res.json())
      .then((data) => setPatients(data));

    fetch("http://localhost:3000/api/appointments")
      .then((res) => res.json())
      .then((data) => setAppointments(data));
  }, []);

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f4f6f8",
        minHeight: "100vh"
      }}
    >
      <h1 style={{ marginBottom: "10px" }}>🏥 Hospital Manager</h1>
      <p style={{ color: "#555", marginBottom: "30px" }}>{message}</p>

      <Section title="Doctors">
        {doctors.length === 0 ? (
          <p>No doctors found.</p>
        ) : (
          <ul>
            {doctors.map((doctor) => (
              <li key={doctor._id}>
                {doctor.name} — {doctor.specialty}
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section title="Patients">
        {patients.length === 0 ? (
          <p>No patients found.</p>
        ) : (
          <ul>
            {patients.map((patient) => (
              <li key={patient._id}>
                {patient.name} — {patient.age} years old
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section title="Appointments">
        {appointments.length === 0 ? (
          <p>No appointments found.</p>
        ) : (
          <ul>
            {appointments.map((appointment) => (
              <li key={appointment._id}>
                Doctor: {appointment.doctorId?.name} | Patient: {appointment.patientId?.name} | Date: {appointment.date}
              </li>
            ))}
          </ul>
        )}
      </Section>
    </div>
  );
}

export default App;