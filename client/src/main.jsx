import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Auth from './pages/Auth';
import JobDetails from './pages/JobDetails';
import Dashboard from './pages/Dashboard';
import './styles.css';
function Guard({children}){const {user}=useAuth();return user?children:<Navigate to="/login" replace/>}
function App(){return <AuthProvider><BrowserRouter><Layout><Routes><Route path="/" element={<Home/>}/><Route path="/login" element={<Auth mode="login"/>}/><Route path="/register" element={<Auth mode="register"/>}/><Route path="/jobs/:id" element={<JobDetails/>}/><Route path="/dashboard" element={<Guard><Dashboard/></Guard>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></Layout></BrowserRouter></AuthProvider>}
ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
