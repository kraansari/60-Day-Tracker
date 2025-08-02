import ChecklistCard from "../components/ChecklistCard.jsx";
const tasks = [
  "Morning walk (15–30 mins)",
  "Evening workout (~3 PM)",
  "Top 5 bodyweight exercises",
  "Stretching",
  "Hydration check",
];
export default function Exercise() {
  return (
    <section>
      <h1 className="text-2xl font-bold mb-4">🏃 Exercise</h1>
      {tasks.map((t, i) => <ChecklistCard key={i} task={t} section="Exercise" />)}
    </section>
  );
}
