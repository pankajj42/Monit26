"use client";
import { schedule } from "@/config/content";
import { useInView } from "@/lib/useInView";
function Item({ s }: { s: (typeof schedule)[number] }) {
  const [ref, v] = useInView<HTMLLIElement>("0px", true);
  return <li ref={ref} className={`tli ${v ? "in" : ""}`}><span className="dot">{s.icon}</span><div><h3>{s.title}</h3><p>{s.text}</p></div></li>;
}
export default function PartySchedule() {
  return (
    <section className="sec">
      <h2>WHAT&apos;S THE PLAN?</h2><p>Here&apos;s what we&apos;ve got planned for a day full of fun!</p>
      <ol className="tl">{schedule.map((s) => <Item key={s.title} s={s} />)}</ol>
      <h3 className="end">Let&apos;s make Monit&apos;s day unforgettable!</h3>
      {/* <div className="parents"><b>Parents are welcome too!</b><br />Bring your little ones and stay to enjoy the celebration with us.</div> */}
    </section>
  );
}
