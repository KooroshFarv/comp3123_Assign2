import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/axios"


export default function EmployeeForm() {
    const navigate = useNavigate()
    const {id} = useParams()



    const [employee,setEmployee] = useState({
        name: '',
        email:'',
        department:'',
        position:'',
        salary:''
    })

    const [file, setFile] = useState(null)
    const [preview, setPreview] = useState("")

    useEffect(() => {
    if (id) {
      API.get(`/employees/${id}`)
        .then((res) => {
          setEmployee(res.data);
          if (res.data.profileImage) {
          setPreview(`https://comp3123-assign2-3.onrender.com/api${res.data.profileImage}`);
            }
        })
        .catch(() => {})
    }
  }, [id])

  const handleChange = (e) => {
    setEmployee({...employee, [e.target.name]: e.target.value})
  }

   const handleFile = (e) => {
    const f = e.target.files[0];
    setFile(f);
    if (f) setPreview(URL.createObjectURL(f));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    for (let key in employee) {
      formData.append(key, employee[key]);
    }
    if (file) formData.append("profileImage", file);

    try {
      if (id) {
        await API.put(`/employees/${id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await API.post("/employees", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      navigate("/employees");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="form-container">
      <h2>{id ? "Edit Employee" : "Add Employee"}</h2>

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <input
          name="name"
          placeholder="Name"
          value={employee.name}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          placeholder="Email"
          value={employee.email}
          onChange={handleChange}
          required
        />

        <input
          name="department"
          placeholder="Department"
          value={employee.department}
          onChange={handleChange}
          required
        />

        <input
          name="position"
          placeholder="Position"
          value={employee.position}
          onChange={handleChange}
          required
        />

        <input
          name="salary"
          placeholder="Salary"
          value={employee.salary}
          onChange={handleChange}
        />

        <input type="file" accept="image/*" onChange={handleFile} />

        {preview && (
          <img
            src={preview}
            alt="Preview"
            width="120"
            height="120"
            style={{ marginTop: "10px", borderRadius: "10px" }}
          />
        )}

        <button style={{ marginTop: "15px" }} type="submit">
          {id ? "Update" : "Add"} Employee
        </button>
      </form>
    </div>
  )
}