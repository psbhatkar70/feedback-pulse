import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../axios/api';

function Feedbacks() {
    const [loading,setLoading]=useState(true);
    const { id }=useParams();
    const [project, setProject] = useState(null);
    const [loadingfeedbacks,setloadingfeedback]=useState(true);
    const [feedbacks,setFeedbacks]=useState(true);

    const [selectedCategory, setSelectedCategory] = useState("All");

    const handleFilterChange = async (e) => {
    const category = e.target.value;
    setSelectedCategory(category); 
    await getProjectFeedbacks(category); 
    };

    const getProjectFeedbacks = async (categoryFilter = "All") => {
        try {
            const res = await api.post('/feedback/getAll', { 
            projectId: id, 
            type: categoryFilter 
        });
        setFeedbacks(res.data.data.feedbacks);
    } catch (error) {
        console.error(error);
    }
};



    useEffect(()=>{
        setLoading(true);
        setloadingfeedback(true);
        const getproject =async ()=>{
        try {
            const res=await api.post('/projects/get',{id})
            setProject(res.data.data.project);
            setLoading(false);
        } catch (error) {
            
        };
        
    }
    const getfeedbacks=async ()=>{
        try {
            const res =await api.post('/feedback/getAll',{ projectId:id});
            console.log(res);
            setFeedbacks(res.data.data.feedbacks);
            setloadingfeedback(false);
        } catch (error) {
            
        }
    }
    getproject();
    getfeedbacks();
    getProjectFeedbacks();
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
    {/* PROJECT INFO */}
    {loading && (
      <div
        style={{
          fontSize: "14px",
          color: "#555",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginBottom: "32px"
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
        Loading project details...
      </div>
    )}

    {!loading && (
      <div style={{ marginBottom: "48px" }}>
        <h1
          style={{
            fontSize: "28px",
            fontWeight: "600",
            marginBottom: "12px"
          }}
        >
          {project.name}
        </h1>

        {/* SCRIPT CODE BLOCK */}
        <div
          style={{
            backgroundColor: "#f9f9f9",
            border: "1px solid #e5e5e5",
            borderRadius: "10px",
            padding: "20px",
            marginTop: "20px",
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "13px",
            lineHeight: "1.6",
            color: "#111",
            overflowX: "auto",
            whiteSpace: "pre-wrap"
          }}
        >
          {project.script}
        </div>

        <p
          style={{
            marginTop: "10px",
            fontSize: "13px",
            color: "#666"
          }}
        >
          Just copy this script above and paste it into your <strong>index.html</strong> file.
        </p>
      </div>
    )}

    {/* FEEDBACK SECTION */}
    {loadingfeedbacks && (
      <div
        style={{
          fontSize: "14px",
          color: "#555",
          display: "flex",
          alignItems: "center",
          gap: "10px"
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
        Loading feedbacks...
      </div>
    )}

    {!loadingfeedbacks && (
      <div>
        <h3
          style={{
            fontSize: "20px",
            fontWeight: "600",
            marginBottom: "16px"
          }}
        >
          Feedbacks
        </h3>

        {/* FILTER */}
        <div
          style={{
            marginBottom: "24px",
            display: "flex",
            alignItems: "center",
            gap: "10px"
          }}
        >
          <label style={{ fontSize: "14px", fontWeight: "500" }}>
            Filter by:
          </label>

          <select
            value={selectedCategory}
            onChange={handleFilterChange}
            style={{
              padding: "8px 12px",
              borderRadius: "6px",
              border: "1px solid #ddd",
              fontSize: "14px",
              backgroundColor: "#fff"
            }}
          >
            <option value="All">All</option>
            <option value="Bug">Bug</option>
            <option value="Feature">Feature</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* FEEDBACK LIST */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {feedbacks.map(feedback => (
            <div
              key={feedback.id}
              style={{
                border: "1px solid #e5e5e5",
                borderRadius: "10px",
                padding: "16px",
                backgroundColor: "#fff"
              }}
            >
              <p
                style={{
                  fontSize: "14px",
                  marginBottom: "8px"
                }}
              >
                {feedback.message}
              </p>

              <div
                style={{
                  fontSize: "12px",
                  color: "#666",
                  display: "flex",
                  justifyContent: "space-between"
                }}
              >
                <span>By: {feedback.name}</span>
                <span>Type: {feedback.type}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    )}
  </div>

  {/* Loader animation */}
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

export default Feedbacks