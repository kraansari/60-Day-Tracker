import ChecklistCard from "../components/ChecklistCard.jsx";
const tasks = [
  "No packet food",
  "Avoid rice",
  "Eat only home food",
  "Drink 8+ glasses water",
  "Eat fruits / veggies",
];
export default function Diet() {
  return (
    <section>
      <h1 className="text-2xl font-bold mb-4">🥗 Diet</h1>
      {tasks.map((t, i) => <ChecklistCard key={i} task={t} section="Diet" />)}
    </section>
  );
}
