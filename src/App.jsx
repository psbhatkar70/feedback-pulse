import { useState } from 'react'
import SignUp from './SignUp/SignUp'
import Home from './Home/Home'
import  { BrowserRouter, Routes, Route, Link, Outlet, Navigate } from 'react-router-dom'
import { PrivateRoute, PublicRoute } from './RouteGuards/RouteGuards';
import MyProjects from './MyProjects/MyProjects';
import AddProject from './AddProject/AddProject';
import Feedbacks from './Feedbacks/Feedbacks';
import Login from './Login/Login';

function App() {

  return (
    <>


     <div
    style={{
      margin: 0,
      padding: 0,
      width: "100vw",
      height: "100vh",
      overflow: "hidden"
    }}
  >
      <Routes>

       <Route 
          path="/" 
          element={
            <PublicRoute>
              <SignUp />
            </PublicRoute>
          } 
        />
         <Route 
          path="/login" 
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } 
        />
        
       

        <Route 
          path="/home" 
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          } 
        />

        <Route 
          path="/myprojects" 
          element={
            <PrivateRoute>
              <MyProjects />
            </PrivateRoute>
          } 
        />
         <Route 
          path="/addproject" 
          element={
            <PrivateRoute>
              <AddProject />
            </PrivateRoute>
          } 
        />

         <Route 
          path="/feedbacks/:id"
          element={
            <PrivateRoute>
              <Feedbacks />
            </PrivateRoute>
          } 
        />

        

    </Routes>
    </div>
    </>
  )
}

export default App
