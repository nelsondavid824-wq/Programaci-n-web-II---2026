export default function Mapa({ titulo, consulta }) {
  const url = `https://www.google.com/maps?q=${encodeURIComponent(consulta)}&z=16&hl=es&output=embed`;

  return (
    <iframe
      className="mapa"
      src={url}
      title={`Mapa de ${titulo}`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  );
}
