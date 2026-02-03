import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function Register() {
  const [email, setEmail] = useState("")
  const nav = useNavigate()

  return (
    <div style={{ padding: 40 }}>
      <h1>Register</h1>
      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />
      <button onClick={() => nav("/")}>
        Register
      </button>
    </div>
  )
}
