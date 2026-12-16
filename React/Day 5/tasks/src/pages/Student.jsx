import { useNavigate, useParams } from 'react-router-dom'

const Student = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const studentId = Number(id)
  const validStudent = [101, 102, 103].includes(studentId)

  return (
    <>
      <section className="p-10">
        <div className="flex h-100 flex-col items-center justify-center gap-6 bg-orange-300 p-2">
          <h2 className="w-fit bg-blue-300 p-2 text-center">{validStudent ? `Student ${studentId}` : 'Student not found'}</h2>
          <div className="flex gap-3">
            <button className="bg-white px-4 py-2 disabled:opacity-50" disabled={!validStudent || studentId === 101} onClick={() => navigate(`/student/${studentId - 1}`)}>Back</button>
            <button className="bg-white px-4 py-2 disabled:opacity-50" disabled={!validStudent || studentId === 103} onClick={() => navigate(`/student/${studentId + 1}`)}>Next</button>
          </div>
        </div>
      </section>
    </>
  )
}

export default Student
