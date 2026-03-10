import React, { useState, useEffect } from 'react';
import StudentTable from './components/StudentTable';
import AddStudentModal from './components/AddStudentModal';
import EditStudentModal from './components/EditStudentModal';
import { initialStudents } from './data/studentsData';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    setTimeout(() => {
      const savedStudents = JSON.parse(localStorage.getItem('students'));
      setStudents(savedStudents?.length ? savedStudents : initialStudents);
      setLoading(false);
    }, 1000);
  }, []);

  const addStudent = (student) => {
    const newStudent = { ...student, id: Date.now() };
    const updatedStudents = [newStudent, ...students];
    setStudents(updatedStudents);
    localStorage.setItem('students', JSON.stringify(updatedStudents));
    setShowAddModal(false);
  };

  const updateStudent = (updatedStudent) => {
    const updatedStudents = students.map(s => 
      s.id === updatedStudent.id ? updatedStudent : s
    );
    setStudents(updatedStudents);
    localStorage.setItem('students', JSON.stringify(updatedStudents));
    setShowEditModal(false);
    setEditingStudent(null);
  };

  const deleteStudent = (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      const updatedStudents = students.filter(s => s.id !== id);
      setStudents(updatedStudents);
      localStorage.setItem('students', JSON.stringify(updatedStudents));
    }
  };

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(filter.toLowerCase()) ||
    student.email.toLowerCase().includes(filter.toLowerCase())
  );

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading students...</p>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="app-header">
        <h1>Students Management</h1>
        <div className="header-actions">
          <input
            type="text"
            placeholder="Search students..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="search-input"
          />
          
          <button 
            className="add-btn"
            onClick={() => setShowAddModal(true)}
          >
            + Add Student
          </button>
        </div>
      </header>

      <StudentTable 
        students={filteredStudents}
        onEdit={(student) => {
          setEditingStudent(student);
          setShowEditModal(true);
        }}
        onDelete={deleteStudent}
      />

      <AddStudentModal
        show={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSave={addStudent}
      />

      <EditStudentModal
        show={showEditModal}
        student={editingStudent}
        onClose={() => {
          setShowEditModal(false);
          setEditingStudent(null);
        }}
        onSave={updateStudent}
      />
    </div>
  );
}

export default App;
