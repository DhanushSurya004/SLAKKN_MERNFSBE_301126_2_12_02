const ActionButton = ({ variant, children }) => {
  const colorClass = variant === 'primary' ? 'bg-red-600' : 'bg-blue-600'

  return (
    <>
    <button
      type="button"
      className={`rounded-lg px-4 py-2 font-bold text-white ${colorClass}`}
    >
      {children}
    </button>
    </>
  )
}

export default ActionButton
