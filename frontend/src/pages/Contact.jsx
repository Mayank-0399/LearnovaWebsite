import { useState } from "react";
import { Mail, MapPin, Clock3, Send, CheckCircle2 } from "lucide-react";
import api from "../api";

export default function Contact() {
  const [form,setForm]=useState({name:"",email:"",subject:"",message:""}),[status,setStatus]=useState("");
  const submit=async e=>{e.preventDefault();setStatus("loading");try{await api.post("/contact",form);setStatus("sent");setForm({name:"",email:"",subject:"",message:""});}catch(err){setStatus(err.response?.data?.message||"Something went wrong. Please try again.");}};
  return <><section className="mesh py-20"><div className="container-page text-center"><span className="text-purple font-bold uppercase tracking-[.16em] text-sm">Contact us</span><h1 className="text-5xl md:text-6xl font-extrabold mt-4">Let’s start a conversation.</h1><p className="text-slate-500 text-lg mt-5">Questions, ideas, or just not sure where to begin? We’re here.</p></div></section>
  <section className="py-20"><div className="container-page grid lg:grid-cols-[.72fr_1.28fr] gap-12">
    <div><h2 className="text-3xl font-extrabold">We’d love to hear from you.</h2><p className="text-slate-500 leading-7 mt-4">Our learner support team usually responds within one business day.</p><div className="space-y-5 mt-8">{[[Mail,"Email us","hello@learnova.com"],[MapPin,"Visit us","Indiranagar, Bengaluru, India"],[Clock3,"Support hours","Mon–Fri, 9:00–18:00 IST"]].map(([Icon,t,p])=><div className="flex gap-4"><span className="w-11 h-11 shrink-0 bg-lilac text-purple rounded-xl grid place-items-center"><Icon size={20}/></span><div><b>{t}</b><p className="text-slate-500 text-sm mt-1">{p}</p></div></div>)}</div></div>
    <form onSubmit={submit} className="bg-cream rounded-3xl p-7 md:p-10">
      {status==="sent"?<div className="min-h-80 grid place-items-center text-center"><div><CheckCircle2 className="mx-auto text-purple" size={52}/><h3 className="text-2xl font-bold mt-4">Message received!</h3><p className="text-slate-500 mt-2">We’ll be in touch very soon.</p><button type="button" onClick={()=>setStatus("")} className="mt-6 text-purple font-bold">Send another message</button></div></div>:<>
      <div className="grid sm:grid-cols-2 gap-5"><Field label="Your name"><input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="w-full bg-white border border-slate-200 rounded-xl p-3.5" placeholder="Jane Doe"/></Field><Field label="Email address"><input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="w-full bg-white border border-slate-200 rounded-xl p-3.5" placeholder="jane@example.com"/></Field></div>
      <Field label="What can we help with?"><select required value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} className="w-full bg-white border border-slate-200 rounded-xl p-3.5"><option value="">Choose a topic</option><option>Course guidance</option><option>Technical support</option><option>Teams & business</option><option>Partnerships</option><option>Something else</option></select></Field>
      <Field label="Your message"><textarea required rows="5" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} className="w-full bg-white border border-slate-200 rounded-xl p-3.5 resize-none" placeholder="Tell us a little more..."/></Field>
      {status&&status!=="loading"&&<p className="text-red-600 text-sm">{status}</p>}<button disabled={status==="loading"} className="bg-purple text-white rounded-xl px-6 py-4 font-bold flex items-center gap-2 mt-5 disabled:opacity-60">{status==="loading"?"Sending...":<>Send message <Send size={17}/></>}</button></>}
    </form>
  </div></section></>;
}
function Field({label,children}){return <label className="block mt-5 first:mt-0"><span className="block text-sm font-bold mb-2">{label}</span>{children}</label>}
