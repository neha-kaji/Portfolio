export default function Sheet({ id, title, className = "", children }) {
  return (
    <section className={`sheet ${className}`.trim()} id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
