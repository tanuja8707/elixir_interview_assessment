import Grid from '@mui/material/Grid'
import React, { useState, useMemo, useEffect } from 'react';
import './App.css';

// Mock data
const initialStudents = [
  { rollno: 1, name: 'Tanuja Soni', department: 'CSE', year:"1", cgpa:"8" },
  { rollno: 2, name: 'Ram', department: 'ECE', year:"2", cgpa:"10" },
  { rollno: 3, name: 'Arjun', department: 'ME', year:"3", cgpa:"7" },
  { rollno: 4, name: 'Poonam', department: 'CE', year:"4", cgpa:"5" },
  { rollno: 5, name: 'Sita', department: 'EE', year:"1", cgpa:"4" },
];


// Modal Component
const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>{title}</h2>
          <button onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
};

// Student Component
const StudentForm = ({ students,currentStudent, onClose, onSave }) => {
  const [student, setStudent] = useState(
    currentStudent || { rollno: '', name: '', department: '', year: '', cgpa: '' }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent((prev) => ({ ...prev, [name]: value }));
  };

  //reset add student form 
  const resetForm = () => {
    console.log("reset button is clicked")
    setStudent({
      rollno: getNextRollNumber(students),
      name: "",
      department: "",
      year: "",
      cgpa: ""
    });
  };

  function getNextRollNumber(students) {
    if (!students || students.length === 0) return 1;

    const maxRoll = Math.max(
      ...students.map(s => Number(s.rollno))
    );

    return maxRoll + 1;
  }

  useEffect(() => {
    if (!currentStudent) {
      setStudent(prev => ({
        ...prev,
        rollno: getNextRollNumber(students)
      }));
    }
  }, [students, currentStudent]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!student.name || !student.department || !student.year || !student.cgpa) return;
    onSave(student);
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className='pr-4'>
      <label>
        Roll No:
        <input type="text" name="rollno" value={student.rollno} onChange={handleChange} disabled />
      </label>
      <label>
        Name:
        <input type="text" name="name" value={student.name} onChange={handleChange} required />
      </label>
      <label>
        Department:
        <input type="text" name="department" value={student.department} onChange={handleChange} required />
      </label>
      <label>
        Year:
        <input type="text" name="year" value={student.year} onChange={handleChange} required />
      </label>
      <label>
        CGPA:
        <input type="text" name="cgpa" value={student.cgpa} onChange={handleChange} required />
      </label>
      <button type="submit" className='mr-3'>Save</button>
      <button type="reset" onClick={resetForm} className='mr-3'>Clear</button>
      <button type="button" onClick={onClose}>
        Cancel
      </button>
    </form>
  );
};

// Main App Component
const App = () => {
  const [students, setStudents] = useState(initialStudents);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStudent, setCurrentStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  // const { theme, setTheme } = useState("light");

  // const toggleTheme = () => {
  //   setTheme(prev => (prev === "light" ? "dark" : "light"));
  // };

  // Add a new student
  const addStudent = (student) => {
    // student.rollno = Date.now(); // Simple unique ID generation
    setStudents((prev) => [...prev, student]);
  };

  // Update an existing student
  const updateStudent = (updatedStudent) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.rollno === updatedStudent.rollno ? updatedStudent : student
      )
    );
  };

  // Delete a student
  const deleteStudent = (rollno) => {
    setStudents((prev) => prev.filter((student) => student.rollno !== rollno));
  };

  // Open modal for adding
  const handleAddClick = () => {
    setCurrentStudent(null);
    setIsModalOpen(true);
  };

  // Open modal for editing
  const handleEditClick = (student) => {
    setCurrentStudent(student);
    setIsModalOpen(true);
  };

  const filteredAndSortedStudents = useMemo(() => {
    let filtered = students;
    if (searchTerm) {
      filtered = students.filter(
        (student) =>
          student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          student.cgpa.includes(searchTerm)
      );
    }

    return filtered.sort((a, b) => {
      if (a[sortBy] < b[sortBy]) return -1;
      if (a[sortBy] > b[sortBy]) return 1;
      return 0;
    });
  }, [students, searchTerm, sortBy]);

  return (
    <div className="container">
      <h1 className='text-center'>Student Data Manager</h1>
      <Grid container sx={{justifyContent: "center", alignItems: "center" }}>
        <Grid size={12} >
          <div className="controls text-center">
            <input
              type="text"
              placeholder="Search by rollno or name"
              className='mr-3'
              value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className='mr-3'>
              <option value="name">Sort by Name</option>
              <option value="grade">Sort by CGPA</option>
            </select>
            <button onClick={handleAddClick}>Add Student</button>
            {/* <button onClick={toggleTheme}>{theme === "light" ? "Dark" : "Light"} Toggle Light/Dark Mode </button> */}
        </div>
      </Grid>
      <Grid size={12} className="display-grid pt-3 text-center">
      <table >
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Department</th>
            <th>Year</th>
            <th>CGPA</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredAndSortedStudents.map((student) => (
            <tr key={student.rollno}>
              <td>{student.rollno}</td>
              <td>{student.name}</td>
              <td>{student.department}</td>
              <td>{student.year}</td>
              <td>{student.cgpa}</td>
              <td>
                <button onClick={() => handleEditClick(student)} className='mr-3'>Edit</button>
                <button onClick={() => deleteStudent(student.rollno)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </Grid>
      </Grid>
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={currentStudent ? 'Edit Student' : 'Add Student'}
      >
        <StudentForm
          students={students}
          currentStudent={currentStudent}
          onClose={() => setIsModalOpen(false)}
          onSave={currentStudent ? updateStudent : addStudent}
        />
      </Modal>
    </div>
  );
};

export default App;
