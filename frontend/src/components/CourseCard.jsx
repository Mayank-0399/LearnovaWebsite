import { Link } from "react-router-dom";
import { Clock3, Star, ArrowUpRight } from "lucide-react";

export default function CourseCard({ course }) {
  return <article className="card-hover group bg-white border border-slate-100 rounded-2xl overflow-hidden transition-all duration-300">
    <Link to={`/courses/${course.slug}`} className="block h-48 overflow-hidden relative">
      <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500"/>
      <span className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg text-xs font-bold">{course.category}</span>
    </Link>
    <div className="p-5">
      <div className="flex justify-between items-center text-xs text-slate-500 mb-3"><span className="flex items-center gap-1.5"><Clock3 size={14}/>{course.duration}</span><span className="flex items-center gap-1 text-amber-500 font-bold"><Star size={14} fill="currentColor"/>{course.rating}</span></div>
      <Link to={`/courses/${course.slug}`}><h3 className="text-lg font-bold leading-6 group-hover:text-purple transition line-clamp-2">{course.title}</h3></Link>
      <p className="text-sm text-slate-500 mt-2">with {course.instructor}</p>
      <div className="border-t border-slate-100 mt-5 pt-4 flex justify-between items-center">
        <span className="font-display font-extrabold text-lg">${course.price}<span className="text-xs text-slate-400 font-sans font-normal"> USD</span></span>
        <Link to={`/courses/${course.slug}`} className="w-9 h-9 rounded-full bg-lilac text-purple grid place-items-center group-hover:bg-purple group-hover:text-white"><ArrowUpRight size={17}/></Link>
      </div>
    </div>
  </article>
}
