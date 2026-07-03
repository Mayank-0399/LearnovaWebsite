import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Play, Sparkles, Users, BookOpen, Award, Globe2, Check, Quote, Star, Zap, Palette, Code2, ChartNoAxesCombined } from "lucide-react";
import api from "../api";
import { fallbackCourses } from "../data/fallbackCourses";
import CourseCard from "../components/CourseCard";
import SectionTitle from "../components/SectionTitle";

export default function Home() {
  const [courses,setCourses] = useState(fallbackCourses);
  useEffect(()=>{ api.get("/courses").then(r=>setCourses(r.data)).catch(()=>{}); },[]);
  return <>
    <section className="mesh overflow-hidden">
      <div className="container-page min-h-[710px] py-16 lg:py-20 grid lg:grid-cols-[1.05fr_.95fr] items-center gap-12">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-white border border-purple/10 shadow-sm rounded-full py-2 px-4 text-sm font-bold text-purple"><Sparkles size={15}/>Learn without limits</div>
          <h1 className="text-[45px] sm:text-[60px] lg:text-[72px] leading-[1.03] font-extrabold mt-6">Skills that turn<br/>curiosity into<br/><span className="text-purple">momentum.</span></h1>
          <p className="text-lg text-slate-600 leading-8 mt-6 max-w-xl">Learn from people who’ve done the work. Build practical skills, create real projects, and grow into what’s next.</p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link to="/courses" className="bg-purple text-white rounded-xl px-6 py-4 font-bold flex items-center gap-2 hover:bg-[#5948ee] shadow-lg shadow-purple/20">Explore courses <ArrowRight size={18}/></Link>
            <a href="#story" className="bg-white rounded-xl px-6 py-4 font-bold flex items-center gap-2 border border-slate-200 hover:border-purple"><span className="w-7 h-7 rounded-full bg-ink text-white grid place-items-center"><Play size={12} fill="white"/></span> See how it works</a>
          </div>
          <div className="flex items-center gap-4 mt-10"><div className="flex -space-x-3">{["photo-1494790108377-be9c29b29330","photo-1500648767791-00dcc994a43e","photo-1534528741775-53994a69daeb","photo-1507003211169-0a1dd7228f2d"].map(id=><img key={id} src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=80&q=80`} className="w-10 h-10 rounded-full object-cover border-2 border-white"/>)}</div><div><div className="flex text-amber-400">{[1,2,3,4,5].map(x=><Star key={x} size={14} fill="currentColor"/>)}</div><p className="text-xs text-slate-500 mt-1"><b className="text-ink">4.9/5</b> from 12k+ learners</p></div></div>
        </div>
        <div className="relative lg:h-[580px]">
          <div className="absolute w-[420px] h-[420px] bg-purple rounded-full top-12 left-1/2 -translate-x-1/2 opacity-10 blur-2xl"/>
          <div className="relative mx-auto max-w-[460px] h-[540px] rounded-[32px] overflow-hidden shadow-soft">
            <img className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=90" alt="Students learning together"/>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent"/>
          </div>
          <div className="glass absolute top-8 -left-4 lg:-left-10 rounded-2xl p-4 shadow-soft flex items-center gap-3"><span className="w-11 h-11 rounded-xl bg-amber-100 text-amber-600 grid place-items-center"><Award/></span><div><b className="block">Expert mentors</b><span className="text-xs text-slate-500">Learn from the best</span></div></div>
          <div className="glass absolute bottom-8 -right-2 lg:-right-10 rounded-2xl p-5 shadow-soft w-48"><div className="flex justify-between text-sm"><b>Weekly progress</b><span className="text-purple font-bold">84%</span></div><div className="h-2 bg-slate-100 mt-3 rounded-full"><div className="h-full w-[84%] bg-purple rounded-full"/></div><p className="text-xs text-slate-500 mt-3">You’re crushing it! 🔥</p></div>
        </div>
      </div>
    </section>
    <section className="border-y border-slate-100 py-8"><div className="container-page grid grid-cols-2 md:grid-cols-4 gap-8">{[["50K+","Active learners"],["120+","Expert-led courses"],["32","Countries reached"],["94%","Career impact"]].map(([n,l])=><div key={l} className="text-center"><div className="font-display font-extrabold text-2xl">{n}</div><div className="text-sm text-slate-500 mt-1">{l}</div></div>)}</div></section>
    <section className="py-24 bg-cream" id="story"><div className="container-page">
      <SectionTitle center eyebrow="Learn your way" title="Everything you need to grow" text="Practical learning experiences designed around your goals, your pace, and the career you want."/>
      <div className="grid md:grid-cols-3 gap-5 mt-12">
        {[ [Zap,"Learn by doing","Skip the endless theory. Build practical projects with guidance at every step.","bg-amber-100 text-amber-600"],[Users,"Learn with experts","Get direct insights from professionals who know what the work really takes.","bg-lilac text-purple"],[Award,"Earn proof of skill","Complete milestones, earn certificates, and create work that speaks for itself.","bg-cyan-100 text-cyan-700"] ].map(([Icon,title,text,color])=><div key={title} className="bg-white rounded-2xl p-7 border border-slate-100"><span className={`w-12 h-12 rounded-xl grid place-items-center ${color}`}><Icon size={23}/></span><h3 className="text-xl font-bold mt-6">{title}</h3><p className="text-slate-500 leading-7 mt-3">{text}</p></div>)}
      </div>
    </div></section>
    <section className="py-24"><div className="container-page">
      <div className="flex flex-wrap items-end justify-between gap-5"><SectionTitle eyebrow="Popular right now" title="Courses learners love" text="Hand-picked paths to help you build relevant, in-demand skills."/><Link to="/courses" className="font-bold text-purple flex items-center gap-2">View all courses <ArrowRight size={18}/></Link></div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">{courses.slice(0,6).map(c=><CourseCard key={c._id} course={c}/>)}</div>
    </div></section>
    <section className="py-24 bg-ink text-white overflow-hidden"><div className="container-page grid lg:grid-cols-2 gap-16 items-center">
      <div className="relative"><div className="rounded-[28px] overflow-hidden h-[510px] max-w-[480px]"><img src="https://images.unsplash.com/photo-1544717297-fa95b6ee9643?auto=format&fit=crop&w=1000&q=90" className="w-full h-full object-cover" alt="Learner studying"/></div><div className="absolute -bottom-6 right-0 lg:right-6 bg-purple rounded-2xl p-6 w-56"><Quote/><p className="mt-3 font-bold">“The project feedback changed how I approach my work.”</p><span className="text-xs text-white/70 block mt-3">— Nia, UX designer</span></div></div>
      <div><div className="text-[#a99fff] font-bold text-sm uppercase tracking-[.16em]">Why Learnova</div><h2 className="text-4xl md:text-5xl leading-tight mt-4 font-extrabold">Learning built around real progress.</h2><p className="text-slate-400 text-lg leading-8 mt-5">We believe education should feel useful from day one. Every course combines focused lessons, hands-on practice, and human support.</p><div className="space-y-5 mt-8">{["Learn on your schedule, from anywhere","Build portfolio-worthy projects","Get feedback from expert mentors","Join a supportive global community"].map(x=><div key={x} className="flex items-center gap-3"><span className="w-7 h-7 rounded-full bg-purple/25 text-[#aaa1ff] grid place-items-center"><Check size={15}/></span><b>{x}</b></div>)}</div><Link to="/about" className="inline-flex mt-9 bg-white text-ink px-6 py-4 rounded-xl font-bold items-center gap-2 hover:bg-lilac">Our approach <ArrowRight size={18}/></Link></div>
    </div></section>
    <section className="py-24"><div className="container-page"><SectionTitle center eyebrow="Explore paths" title="Find your next direction"/>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">{[[Code2,"Development","42 courses","bg-blue-50 text-blue-600"],[Palette,"Design","28 courses","bg-pink-50 text-pink-600"],[ChartNoAxesCombined,"Business","34 courses","bg-amber-50 text-amber-600"],[Sparkles,"AI & Data","31 courses","bg-violet-50 text-violet-600"]].map(([Icon,t,n,color])=><Link to="/courses" key={t} className="border border-slate-100 rounded-2xl p-6 hover:border-purple hover:-translate-y-1"><span className={`w-11 h-11 rounded-xl grid place-items-center ${color}`}><Icon size={21}/></span><h3 className="mt-5 font-bold">{t}</h3><p className="text-sm text-slate-400 mt-1">{n}</p></Link>)}</div>
    </div></section>
    <section className="pb-24"><div className="container-page bg-purple rounded-[28px] px-7 py-14 md:p-16 text-white relative overflow-hidden text-center"><div className="absolute w-64 h-64 border-[50px] border-white/5 rounded-full -top-24 -left-20"/><div className="absolute w-72 h-72 bg-white/5 rounded-full -bottom-40 -right-10"/><h2 className="text-3xl md:text-5xl font-extrabold relative">Your next chapter starts here.</h2><p className="text-white/75 text-lg mt-4 relative">Join thousands of learners turning ambition into ability.</p><Link to="/signup" className="relative inline-flex mt-8 bg-white text-purple rounded-xl px-7 py-4 font-bold items-center gap-2 hover:scale-105">Start learning for free <ArrowRight size={18}/></Link></div></section>
  </>;
}
