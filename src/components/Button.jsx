export default function Button({ color = "blue", text = "Bouton", onClick }) {
  const palette = {
    green: "bg-green-600 hover:bg-green-700",
    blue: "bg-blue-600 hover:bg-blue-700",
    red: "bg-red-600 hover:bg-red-700"
  };
  return (
    <button
      onClick={onClick}
      className={`${palette[color] || palette.blue} text-white px-4 py-2 rounded`}
    >
      {text}
    </button>
  );
}
