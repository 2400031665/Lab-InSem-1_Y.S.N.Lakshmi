import { useState } from 'react';
import './App.css';

const initialData = [
  { name: 'Alice Johnson', department: 'Engineering', salary: 75000 },
  { name: 'Bob Smith', department: 'Marketing', salary: 62000 },
  { name: 'Charlie Lee', department: 'Finance', salary: 68000 },
  { name: 'Diana Prince', department: 'HR', salary: 59000 },
  { name: 'Ethan Hunt', department: 'Operations', salary: 71000 },
];

function App() {
  const [data, setData] = useState(initialData);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }

    const sortedData = [...data].sort((a, b) => {
      if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
      if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
      return 0;
    });

    setSortConfig({ key, direction });
    setData(sortedData);
  };

  return (
    <div className="container">
      <h2>Employee Table</h2>
      <table>
        <thead>
          <tr>
            <th onClick={() => handleSort('name')}>Name</th>
            <th onClick={() => handleSort('department')}>Department</th>
            <th onClick={() => handleSort('salary')}>Salary</th>
          </tr>
        </thead>
        <tbody>
          {data.map((employee, index) => (
            <tr key={index}>
              <td>{employee.name}</td>
              <td>{employee.department}</td>
              <td>${employee.salary.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;

