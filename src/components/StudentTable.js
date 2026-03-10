import React from 'react';
import { FaEdit, FaTrash, FaDownload } from 'react-icons/fa';
import { exportToExcel } from '../utils/excelUtils';

const StudentTable = ({ students, onEdit, onDelete }) => {
  return (
    <div className="table-container">
      <div className="table-header">
        <h2>Students List ({students.length})</h2>
        <button 
          className="download-btn"
          onClick={() => exportToExcel(students, 'students-data')}
        >
          <FaDownload /> Download Excel
        </button>
      </div>
      
      <div className="table-wrapper">
        <table className="students-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="4" className="no-data">
                  No students found
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.age}</td>
                  <td className="actions">
                    <button 
                      className="edit-btn"
                      onClick={() => onEdit(student)}
                    >
                      <FaEdit />
                    </button>
                    <button 
                      className="delete-btn"
                      onClick={() => onDelete(student.id)}
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentTable;
