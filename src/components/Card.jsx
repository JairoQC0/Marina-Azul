export default function Card({ title, text }) {
  return (
    <div className="bg-blancoElegante rounded-2xl shadow-md p-6 border border-periwinkle hover:shadow-lg transition">
      <h2 className="text-lg font-semibold text-spaceCadet mb-2">{title}</h2>
      <p className="text-sm text-marianBlue">{text}</p>
    </div>
  );
}
