import { useEffect, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import api from "../api";
import { fallbackCourses } from "../data/fallbackCourses";
import CourseCard from "../components/CourseCard";

export default function Courses() {
  const [courses,setCourses]=useState(fallbackCourses), [search,setSearch]=useState(""), [category,setCategory]=useState("All");
  useEffect(()=>{ api.get("/courses").then(r=>setCourses(r.data)).catch(()=>{}); },[]);
  const cats=["All",...new Set(courses.map(c=>c.category))];
  const shown=courses.filter(c=>(category==="All"||c.category===category)&&(`${c.title} ${c.description}`.toLowerCase().includes(search.toLowerCase())));
  return <><section className="bg-lilac/60 py-20"><div className="container-page text-center"><span className="text-purple font-bold uppercase tracking-[.16em] text-sm">Course catalog</span><h1 className="text-4xl md:text-6xl font-extrabold mt-4">Learn what moves you.</h1><p className="text-slate-500 text-lg mt-5 max-w-2xl mx-auto">Expert-led, project-based courses designed to turn new knowledge into lasting skill.</p><div className="max-w-2xl mx-auto relative mt-9"><Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20}/><input value={search} onChange={e=>setSearch(e.target.value)} className="w-full bg-white border border-white rounded-2xl py-5 pl-14 pr-5 shadow-soft" placeholder="What do you want to learn?"/></div></div></section>
  <section className="py-16"><div className="container-page"><div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2">{cats.map(c=><button onClick={()=>setCategory(c)} key={c} className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-bold ${category===c?"bg-ink text-white":"bg-slate-100 text-slate-600 hover:bg-lilac"}`}>{c}</button>)}</div><div className="flex justify-between items-center my-9"><p className="text-slate-500"><b className="text-ink">{shown.length}</b> courses found</p><button className="flex items-center gap-2 text-sm font-bold border rounded-xl px-4 py-2.5"><SlidersHorizontal size={16}/> Filters</button></div><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{shown.map(c=><CourseCard key={c._id} course={c}/>)}</div>{!shown.length&&<div className="text-center py-20"><h3 className="text-2xl font-bold">No courses found</h3><p className="text-slate-500 mt-2">Try a different search or category.</p></div>}</div></section></>;
}
