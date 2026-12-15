const Card = ({ title, children }) => {
  return (
    <>
    <section className="rounded-lg border bg-white p-4 shadow-md">
      <h2 className="mb-2 text-xl font-bold text-gray-900">{title}</h2>
      <div className="space-y-1 text-gray-700">{children}</div>
    </section>
    </>
  )
}

export default Card
