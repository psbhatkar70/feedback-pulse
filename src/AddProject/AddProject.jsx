import React, { useState } from 'react'
import api from '../axios/api';
import { useNavigate } from 'react-router-dom';

function AddProject() {
    const [input,setInput]=useState('');
    const [error,setError]=useState(null);
    const [loading ,setLoading]=useState(false);
    const navigate=useNavigate();

    const handleChange = (event) => {
    setInput(event.target.value);
  }
    const handleSunmit = async()=>{
            if(loading) return;
            if(!input){ 
                alert("Name must be given");
                return;
            }
            setLoading(true);


        try {
            const name =input;
            console.log(name);

            const res = await api.post('/projects/create',{ name });
            alert("Project created successfully");
            const id=res.data.data.id;
            console.log(res);
            console.log(id);
            setLoading(false);
            navigate(`/feedbacks/${id}`);
            
        } catch (error) {
            setLoading(false);
        }
    }


  return (
   <>
  <div
    style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#ffffff",
      fontFamily: "Inter, sans-serif",
      color: "#111"
    }}
  >
    <div
      style={{
        width: "100%",
        maxWidth: "420px",
        display: "flex",
        flexDirection: "column",
        gap: "16px"
      }}
    >
      <label
        style={{
          fontSize: "14px",
          fontWeight: "500",
          color: "#333"
        }}
      >
        Enter your project name
      </label>

      <input
        type="text"
        onChange={handleChange}
        style={{
          padding: "14px 16px",
          fontSize: "14px",
          borderRadius: "8px",
          border: "1px solid #ddd",
          outline: "none",
          color: "#111"
        }}
      />

      <button
        onClick={handleSunmit}
        style={{
          marginTop: "12px",
          padding: "14px",
          fontSize: "14px",
          fontWeight: "500",
          borderRadius: "8px",
          border: "1px solid #111",
          backgroundColor: "#111",
          color: "#ffffff",
          cursor: "pointer"
        }}
      >
        Submit
      </button>
    </div>
  </div>
</>


   
  )
}

export default AddProject