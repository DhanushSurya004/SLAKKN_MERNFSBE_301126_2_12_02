import { useNavigate } from 'react-router-dom'

const PageLayout = ({ title, nextPath }) => {
  const navigate = useNavigate()
  return (
    <>
      <section className="p-10">
        <div className="flex h-100 flex-col items-center justify-center gap-6 bg-orange-300 p-2">
          <h2 className="w-fit bg-blue-300 p-2 text-center">{title}</h2>
          <div className="flex gap-3">
            <button className="bg-white px-4 py-2" onClick={() => navigate(-1)}>Back</button>
            <button className="bg-white px-4 py-2" onClick={() => navigate(nextPath)}>Next</button>
          </div>
        </div>
      </section>
    </>
  )
}

export default PageLayout
