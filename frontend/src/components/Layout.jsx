import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { Menu, X, GraduationCap, ArrowRight, Instagram, Linkedin, Youtube } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const links = [["Home","/"],["Courses","/courses"],["About","/about"],["Services","/services"],["Contact","/contact"]];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  return <div className="min-h-screen flex flex-col">
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-100">
      <div className="container-page h-[76px] flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 font-display font-extrabold text-xl">
          <span className="w-10 h-10 rounded-xl bg-purple text-white grid place-items-center rotate-[-3deg]"><GraduationCap size={23}/></span>
          Learnova
        </Link>
        <nav className="hidden lg:flex items-center gap-8">
          {links.map(([label,path]) => <NavLink key={path} to={path} className={({isActive}) => `text-sm font-semibold ${isActive ? "text-purple" : "text-slate-600 hover:text-ink"}`}>{label}</NavLink>)}
        </nav>
        <div className="hidden lg:flex items-center gap-3">
          {user ? <>
            <Link to={user.role === "admin" ? "/admin" : "/my-courses"} className="text-sm font-semibold px-4 py-2">Hi, {user.name.split(" ")[0]}</Link>
            <button onClick={logout} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold hover:bg-slate-50">Log out</button>
          </> : <>
            <Link to="/login" className="text-sm font-bold px-4 py-2.5">Log in</Link>
            <Link to="/signup" className="bg-ink text-white rounded-xl px-5 py-3 text-sm font-bold hover:bg-purple">Start learning</Link>
          </>}
        </div>
        <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
      </div>
      {open && <div className="lg:hidden bg-white border-t border-slate-100 px-5 py-5">
        <div className="flex flex-col gap-1">
          {links.map(([label,path]) => <Link onClick={() => setOpen(false)} key={path} to={path} className="font-semibold py-3">{label}</Link>)}
          <div className="border-t border-slate-100 mt-2 pt-4 flex gap-3">
            <Link onClick={() => setOpen(false)} to={user ? (user.role === "admin" ? "/admin" : "/my-courses") : "/login"} className="flex-1 text-center border rounded-xl py-3 font-bold">{user ? "Dashboard" : "Log in"}</Link>
            {!user && <Link onClick={() => setOpen(false)} to="/signup" className="flex-1 text-center bg-purple text-white rounded-xl py-3 font-bold">Join free</Link>}
          </div>
        </div>
      </div>}
    </header>
    <main className="flex-1"><Outlet/></main>
    <footer className="bg-ink text-white pt-16 pb-8">
      <div className="container-page">
        <div className="grid md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 pb-12">
          <div><div className="flex items-center gap-2.5 font-display font-extrabold text-xl"><span className="w-9 h-9 bg-purple rounded-xl grid place-items-center"><GraduationCap size={21}/></span>Learnova</div><p className="text-slate-400 mt-5 max-w-xs leading-7">Education designed for the real world. Learn with experts, build meaningful projects, and move your future forward.</p><div className="flex gap-3 mt-6">{[Instagram,Linkedin,Youtube].map((Icon,i)=><a key={i} href="#" className="w-9 h-9 rounded-lg bg-white/8 grid place-items-center hover:bg-purple"><Icon size={17}/></a>)}</div></div>
          <FooterLinks title="Explore" links={["All courses","My learning","For business","Become a mentor"]}/>
          <FooterLinks title="Company" links={["About us","Careers","Stories","Contact"]}/>
          <div><h4 className="font-bold mb-5">Stay curious</h4><p className="text-slate-400 text-sm leading-6">Weekly ideas, resources, and course drops.</p><div className="mt-4 flex bg-white/8 rounded-xl p-1"><input className="bg-transparent min-w-0 px-3 text-sm w-full" placeholder="Your email"/><button className="w-10 h-10 bg-purple rounded-lg grid place-items-center"><ArrowRight size={18}/></button></div></div>
        </div>
        <div className="border-t border-white/10 pt-7 flex flex-wrap justify-between gap-3 text-sm text-slate-500"><span>© 2026 Learnova Academy. All rights reserved.</span><span>Privacy · Terms · Cookies</span></div>
      </div>
    </footer>
  </div>;
}
function FooterLinks({title,links}) { return <div><h4 className="font-bold mb-5">{title}</h4><div className="space-y-3">{links.map(x=><a key={x} href="#" className="block text-sm text-slate-400 hover:text-white">{x}</a>)}</div></div> }
