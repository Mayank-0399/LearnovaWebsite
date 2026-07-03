import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Auth from "./pages/Auth";
import MyCourses from "./pages/MyCourses";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";

export default function App(){return <Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="courses" element={<Courses/>}/><Route path="courses/:slug" element={<CourseDetail/>}/><Route path="about" element={<About/>}/><Route path="services" element={<Services/>}/><Route path="contact" element={<Contact/>}/><Route path="login" element={<Auth mode="login"/>}/><Route path="signup" element={<Auth mode="signup"/>}/><Route path="my-courses" element={<MyCourses/>}/><Route path="admin" element={<Admin/>}/><Route path="*" element={<NotFound/>}/></Route></Routes>}
