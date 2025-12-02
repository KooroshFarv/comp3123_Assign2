import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function Employees() {
  const { logout } = useAuth();
  const queryClient = useQueryClient();

  const [department, setDepartment] = useState("");
  const [position, setPosition] = useState("")
  const navigate = useNavigate()

  const employeesQuery = useQuery({
    queryKey: ["employees", { department, position }],
    queryFn: async () => {
      const params = {};
      if (department) params.department = department;
      if (position) params.position = position;

      const res = await API.get("/employees", { params });
      return res.data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => API.delete(`/employees/${id}`),
    onSuccess: () => queryClient.invalidateQueries(["employees"]),
  });

  if (employeesQuery.isLoading) return <p>Loading...</p>;

 return (
  <div className="employees-page">

   <header className="header">
  <h2 className="page-title">Employees</h2>
  <button className="logout-btn" onClick={logout}>Logout</button>
</header>

    <div className="filters">
      <input
        placeholder="Search by department"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      />
      <input
        placeholder="Search by position"
        value={position}
        onChange={(e) => setPosition(e.target.value)}
      />
    <button className="add-btn" onClick={() => navigate("/employees/add")}>
        Add Employee
    </button>

    </div>

    <table className="emp-table">
      <thead>
        <tr>
          <th>Photo</th>
          <th>Name</th>
          <th>Email</th>
          <th>Dept</th>
          <th>Position</th>
          <th />
        </tr>
      </thead>

      <tbody>
        {employeesQuery.data.map((emp) => (
          <tr key={emp._id}>
            <td>
              {emp.profileImage && (
                <img
                src={`https://comp3123-assign2-3.onrender.com/api${emp.profileImage}`}
                  alt=""
                  width="50"
                  height="50"
                  style={{ borderRadius: "50%" }}
                />
              )}
            </td>
            <td>{emp.name}</td>
            <td>{emp.email}</td>
            <td>{emp.department}</td>
            <td>{emp.position}</td>
            <td>
              <button className="delete-btn" onClick={() => deleteMutation.mutate(emp._id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>

  </div>
);

}
