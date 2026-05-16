import { useMemo, useState } from 'react';

function DashboardPage({
  username,
  students,
  loadingStudents,
  message,
  error,
  fetchStudents,
  addStudent,
  updateStudent,
  removeStudent,
  logoutUser,
  clearAlerts,
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingId, setEditingId] = useState('');
  const [form, setForm] = useState({
    name: '',
    subject: '',
    marks: '',
  });

  const averageMarks = useMemo(() => {
    if (!students.length) return 0;
    const total = students.reduce((sum, student) => sum + Number(student.marks || 0), 0);
    return (total / students.length).toFixed(1);
  }, [students]);

  const topStudent = useMemo(() => {
    if (!students.length) return 'No records yet';
    const sorted = [...students].sort((a, b) => Number(b.marks) - Number(a.marks));
    return `${sorted[0].name} (${sorted[0].marks})`;
  }, [students]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const resetForm = () => {
    setEditingId('');
    setForm({
      name: '',
      subject: '',
      marks: '',
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    const payload = {
      name: form.name.trim(),
      subject: form.subject.trim(),
      marks: Number(form.marks),
    };

    const result = editingId
      ? await updateStudent(editingId, payload)
      : await addStudent(payload);

    setIsSubmitting(false);
    if (result.ok) {
      resetForm();
    }
  };

  const handleEdit = (student) => {
    clearAlerts();
    setEditingId(student._id);
    setForm({
      name: student.name,
      subject: student.subject,
      marks: String(student.marks),
    });
  };

  const handleDelete = async (studentId) => {
    await removeStudent(studentId);
    if (editingId === studentId) {
      resetForm();
    }
  };

  return (
    <main className="dashboard-page py-4 py-lg-5">
      <div className="container dashboard-container">
        <div className="dashboard-header d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <div>
            <h1 className="dashboard-title mb-1">Student Dashboard</h1>
            <p className="dashboard-subtitle mb-0">Welcome, {username}. Manage records with confidence.</p>
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-light btn-soft" onClick={fetchStudents}>
              Refresh
            </button>
            <button className="btn btn-outline-light btn-soft" onClick={logoutUser}>
              Logout
            </button>
          </div>
        </div>

        {message ? <div className="alert alert-success py-2">{message}</div> : null}
        {error ? <div className="alert alert-danger py-2">{error}</div> : null}

        <section className="row g-3 mb-4">
          <div className="col-12 col-md-4">
            <div className="stat-card h-100">
              <p className="stat-label mb-1">Total Students</p>
              <h3 className="stat-value mb-0">{students.length}</h3>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="stat-card h-100">
              <p className="stat-label mb-1">Average Marks</p>
              <h3 className="stat-value mb-0">{averageMarks}</h3>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="stat-card h-100">
              <p className="stat-label mb-1">Top Performer</p>
              <h3 className="stat-value mb-0 fs-5">{topStudent}</h3>
            </div>
          </div>
        </section>

        <section className="row g-4">
          <div className="col-12 col-xl-4">
            <div className="panel-card h-100">
              <h2 className="panel-title">{editingId ? 'Edit Student' : 'Add New Student'}</h2>
              <form onSubmit={handleSubmit} onChange={clearAlerts}>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    className="form-control form-control-modern"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="subject" className="form-label">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    className="form-control form-control-modern"
                    value={form.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-4">
                  <label htmlFor="marks" className="form-label">
                    Marks
                  </label>
                  <input
                    id="marks"
                    name="marks"
                    type="number"
                    min="0"
                    className="form-control form-control-modern"
                    value={form.marks}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="d-grid gap-2">
                  <button type="submit" className="btn btn-primary btn-modern" disabled={isSubmitting}>
                    {isSubmitting ? 'Saving...' : editingId ? 'Update Student' : 'Add Student'}
                  </button>
                  {editingId ? (
                    <button type="button" className="btn btn-outline-secondary btn-modern" onClick={resetForm}>
                      Cancel Edit
                    </button>
                  ) : null}
                </div>
              </form>
            </div>
          </div>

          <div className="col-12 col-xl-8">
            <div className="panel-card">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="panel-title mb-0">Student Records</h2>
              </div>
              <div className="table-responsive">
                <table className="table table-modern align-middle mb-0">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Subject</th>
                      <th>Marks</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loadingStudents ? (
                      <tr>
                        <td colSpan="4" className="text-center py-4">
                          Loading students...
                        </td>
                      </tr>
                    ) : students.length === 0 ? (
                      <tr>
                        <td colSpan="4" className="text-center py-4">
                          No students found
                        </td>
                      </tr>
                    ) : (
                      students.map((student) => (
                        <tr key={student._id}>
                          <td>{student.name}</td>
                          <td>{student.subject}</td>
                          <td>{student.marks}</td>
                          <td className="text-end">
                            <div className="d-inline-flex gap-2">
                              <button
                                className="btn btn-sm btn-outline-primary"
                                onClick={() => handleEdit(student)}
                              >
                                Edit
                              </button>
                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => handleDelete(student._id)}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default DashboardPage;
