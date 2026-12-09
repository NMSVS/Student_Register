
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api/registrations";

function App() {
  const emptyForm = {
    student_id: "",
    student_name: "",
    course_code: "",
    course_name: "",
    semester: ""
  };

  const [form, setForm] = useState(emptyForm);
  const [registrations, setRegistrations] = useState([]);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const loadData = async () => {
    try {
      const response = await axios.get(API);
      setRegistrations(response.data);
    } catch (error) {
      const details = error.response?.data?.message || error.message;
      alert(`Unable to load data. Check backend server. ${details}`);
    }
  };

  useEffect(() => {
    void loadData();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await axios.put(`${API}/${editId}`, form);
        alert("Registration updated successfully!");
      } else {
        await axios.post(API, form);
        alert("Registration added successfully!");
      }

      setForm(emptyForm);
      setEditId(null);
      void loadData();

    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  const handleEdit = (item) => {
    setForm({
      student_id: item.student_id,
      student_name: item.student_name,
      course_code: item.course_code,
      course_name: item.course_name,
      semester: item.semester
    });

    setEditId(item.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Do you want to delete this registration?")) {
      return;
    }

    try {
      await axios.delete(`${API}/${id}`);
      alert("Registration deleted successfully!");
      await loadData();
    } catch (error) {
      const details = error.response?.data?.message || error.message;
      alert(`Delete failed: ${details}`);
    }
  };

  const filteredData = registrations.filter((item) =>
    item.student_id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">

      <header>
        <h1>Student Course Registration System</h1>
        <p>Register and manage student courses easily</p>
      </header>

      <main>

        <section className="form-card">
          <h2>{editId ? "Update Registration" : "Student Registration"}</h2>

          <form onSubmit={handleSubmit}>

            <div className="form-grid">

              <input
                name="student_id"
                placeholder="Student ID"
                value={form.student_id}
                onChange={handleChange}
                required
              />

              <input
                name="student_name"
                placeholder="Student Name"
                value={form.student_name}
                onChange={handleChange}
                required
              />

              <input
                name="course_code"
                placeholder="Course Code"
                value={form.course_code}
                onChange={handleChange}
                required
              />

              <input
                name="course_name"
                placeholder="Course Name"
                value={form.course_name}
                onChange={handleChange}
                required
              />

              <input
                name="semester"
                placeholder="Semester (Example: 2-1)"
                value={form.semester}
                onChange={handleChange}
                required
              />

            </div>

            <div className="actions">

              <button type="submit">
                {editId ? "Update Registration" : "Register"}
              </button>

              <button
                type="button"
                className="cancel"
                onClick={() => {
                  setForm(emptyForm);
                  setEditId(null);
                }}
              >
                Clear
              </button>

            </div>

          </form>
        </section>

        <section className="table-card">

          <div className="table-heading">
            <h2>Registered Students</h2>

            <input
              className="search"
              placeholder="Search by Student ID"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="table-wrap">

            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Student ID</th>
                  <th>Student Name</th>
                  <th>Course Code</th>
                  <th>Course Name</th>
                  <th>Semester</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {filteredData.length === 0 ? (
                  <tr>
                    <td colSpan="7">No registrations found</td>
                  </tr>
                ) : (

                  filteredData.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.student_id}</td>
                      <td>{item.student_name}</td>
                      <td>{item.course_code}</td>
                      <td>{item.course_name}</td>
                      <td>{item.semester}</td>

                      <td>
                        <button
                          className="edit"
                          onClick={() => handleEdit(item)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete"
                          onClick={() => handleDelete(item.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))

                )}

              </tbody>
            </table>

          </div>

          <p className="count">
            Total Registrations: {filteredData.length}
          </p>

        </section>

      </main>

    </div>
  );
}

export default App;
