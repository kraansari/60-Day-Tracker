import ChecklistCard from "../components/ChecklistCard.jsx";
const tasks = [
  "Dinner before 8–8:30 PM",
  "Sleep by 10 PM",
  "5-min stress relief / meditation",
  "Close eyes + deep breath",
  "Ask for help if needed",
];
export default function Lifestyle() {
  return (
    <section>
      <h1 className="text-2xl font-bold mb-4">🧘 Lifestyle</h1>
      {tasks.map((t, i) => <ChecklistCard key={i} task={t} section="Lifestyle" />)}
    </section>
  );
}
