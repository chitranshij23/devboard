import { useState } from "react"
import { useAuth } from "../store/useAuth"
import { useNavigate } from "react-router-dom"

export default function Login() {
  const [email, setEmail] = useState("")
  const login = useAuth((s) => s.login)
  const nav = useNavigate()

  return (
    <div style={{ padding: 40 }}>
      <h1>Login</h1>
      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />
      <button
        onClick={() => {
          login(email)
          nav("/dashboard")
        }}
      >
        Login
      </button>
    </div>
  )
}
