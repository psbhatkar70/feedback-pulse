import axios from "axios";


const api=axios.create({
  baseURL: 'https://feedback-pulse-backend.onrender.com/api/v1/',
});

api.interceptors.request.use(function(config){
    const token = localStorage.getItem('feed-back-pulse');

    if(token){
        config.headers['Authorization']='Bearer '+token;
    }
    return config;
    
},
function(error){
    if (error.response && error.response.status === 401) {
      console.log("Token expired or invalid. Logging out...");
     
      localStorage.removeItem('feed-back-pulse');
      
      window.location.href = '/'; 
    }
    return Promise.reject(error);
});

export default api;