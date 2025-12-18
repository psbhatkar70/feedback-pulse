import React from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {

    const navigate = useNavigate();
    const handletoprojects=()=>{
        navigate('/myprojects')
    }
    const handletoaddproject=()=>{
        navigate('/addproject')
    }
  return (
  <>
  <div
    style={{
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#ffffff",
      fontFamily: "Inter, sans-serif",
      color: "#111",
      overflow: "hidden"
    }}
  >
    <div
      style={{
        textAlign: "center",
        marginBottom: "40px",
        maxWidth: "600px"
      }}
    >
      <h1
        style={{
          fontSize: "42px",
          fontWeight: "600",
          margin: "0 0 12px 0",
          letterSpacing: "-0.5px"
        }}
      >
        Welcome to Feedback Pulse
      </h1>

      <p
        style={{
          fontSize: "16px",
          color: "#555",
          margin: 0,
          lineHeight: "1.6"
        }}
      >
        Where you can track your feedbacks easily
      </p>
    </div>

    <div
      style={{
        display: "flex",
        gap: "20px"
      }}
    >
      <div>
        <button
          onClick={handletoaddproject}
          style={{
            padding: "14px 28px",
            fontSize: "14px",
            fontWeight: "500",
            borderRadius: "8px",
            border: "1px solid #111",
            backgroundColor: "#111",
            color: "#fff",
            cursor: "pointer"
          }}
        >
          Add Project
        </button>
      </div>

      <div>
        <button
          onClick={handletoprojects}
          style={{
            padding: "14px 28px",
            fontSize: "14px",
            fontWeight: "500",
            borderRadius: "8px",
            border: "1px solid #ddd",
            backgroundColor: "#ffffff",
            color: "#111",
            cursor: "pointer"
          }}
        >
          My Projects
        </button>
      </div>
    </div>
  </div>
</>


  )
}

export default Home