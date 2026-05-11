function CategoryBadge({ categoria }) {
  const categorias = {
    academica: { label: "📖 Académica", color: "#3498db" },
    personal: { label: "🧠 Personal", color: "#2ecc71" },
    profesional: { label: "💼 Profesional", color: "#e67e22" },
    institucional: { label: "🏛️ Institucional", color: "#9b59b6" },
  };

  const cat = categorias[categoria] || categorias.academica;

  return (
    <span className="badge" style={{ backgroundColor: cat.color }}>
      {cat.label}
    </span>
  );
}

export default CategoryBadge;