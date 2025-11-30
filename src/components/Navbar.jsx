import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"

export default function Navbar(){
    const {logout} = useAuth()
    const navigate = useNavigate()

    return(
        <div className="navbar">
            <h2 onClick={() => navigate("/employees")} style={{ cursor: "pointer"}}>Employee manage</h2>
            <button onClick={logout}>Logout</button>
        </div>
    )
}