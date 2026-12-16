import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate()
  const logName = (event) => console.log(event.target.value)

  return (
    <>
      <section className="p-10">
        <div className="flex h-100 flex-col items-center justify-center gap-6 bg-orange-300 p-2">
          <h2 className="w-fit bg-blue-300 p-2 text-center">This is Home</h2>
          <div className="flex flex-wrap justify-center gap-3">
            <button className="bg-white px-4 py-2" onClick={() => navigate('/about')}>About Page</button>
            <button className="bg-white px-4 py-2" onClick={() => navigate('/student/101')}>Student 101</button>
          </div>
        </div>
      </section>
      <section className="flex flex-wrap items-center justify-center gap-4 px-10 pb-10">
        <button className="bg-blue-300 p-2" onClick={() => window.alert('Welcome to React!')}>Show Message</button>
        <input className="border border-gray-500 p-2" type="text" placeholder="Enter your name" onChange={logName} />
      </section>
    </>
  )
}

export default Home
