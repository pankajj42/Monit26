// Fixed, GPU-friendly balloons drifting in the background. Pure CSS transforms.
const B = ["#FF6B6B", "#FFD23F", "#4CC9F0", "#7B2FF7", "#5ED6A5", "#FF9F1C"];
export default function Decor() {
  return <div className="decor" aria-hidden>{B.map((c, i) => (
    <span key={i} className="bg-balloon" style={{ left: `${8 + i * 17}%`, background: c, animationDelay: `${-i * 3}s`, animationDuration: `${16 + i * 2}s` }} />
  ))}</div>;
}
