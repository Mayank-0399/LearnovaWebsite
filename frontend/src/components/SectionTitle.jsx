export default function SectionTitle({ eyebrow, title, text, center=false }) {
  return <div className={center ? "text-center max-w-2xl mx-auto" : "max-w-2xl"}>
    {eyebrow && <div className="text-purple font-bold text-sm uppercase tracking-[.16em] mb-3">{eyebrow}</div>}
    <h2 className="text-3xl md:text-[44px] leading-[1.12] font-extrabold">{title}</h2>
    {text && <p className="mt-4 text-slate-500 text-lg leading-7">{text}</p>}
  </div>
}
