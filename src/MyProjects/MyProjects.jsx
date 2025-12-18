import React, { useEffect, useState } from 'react'
import api from '../axios/api'
import { useNavigate } from 'react-router-dom';

function MyProjects() {
    const [loading,serLoading]=useState(true);
    const [projects,setProjects]=useState();
    const navigate=useNavigate();
    useEffect(()=>{
        const getallprojects=async ()=>{
            try {
                const res = await api.post('/projects/getAll');
                setProjects(res.data.data.allprojects);
                // console.log(res);
                serLoading(false);
            } catch (error) {
                console.log(error);
            }
        }
        getallprojects();
    },[])
  return (
<>
  <div
    style={{
      minHeight: "100vh",
      backgroundColor: "#ffffff",
      fontFamily: "Inter, sans-serif",
      color: "#111",
      padding: "40px 24px",
      maxWidth: "900px",
      margin: "0 auto"
    }}
  >
    <h1
      style={{
        fontSize: "32px",
        fontWeight: "600",
        marginBottom: "24px",
        letterSpacing: "-0.4px"
      }}
    >
      My Projects
    </h1>

    {loading && (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          color: "#555",
          fontSize: "14px"
        }}
      >
        <div
          style={{
            width: "14px",
            height: "14px",
            border: "2px solid #ddd",
            borderTop: "2px solid #111",
            borderRadius: "50%",
            animation: "spin 1s linear infinite"
          }}
        />
        Loading projects...
      </div>
    )}

    {!loading && (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "16px"
        }}
      >
        {projects.map(project => (
          <div
            key={project.id}
            onClick={() => navigate(`/feedbacks/${project.id}`)}
            style={{
              cursor: "pointer",
              border: "1px solid #e5e5e5",
              borderRadius: "10px",
              padding: "20px",
              transition: "all 0.2s ease"
            }}
          >
            <p
              style={{
                fontSize: "15px",
                fontWeight: "500",
                margin: 0,
                color: "#111"
              }}
            >
              {project.name}
            </p>
          </div>
        ))}
      </div>
    )}
  </div>

  {/* Inline keyframes for loader */}
  <style>
    {`
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `}
  </style>
</>

  )
}

export default MyProjects