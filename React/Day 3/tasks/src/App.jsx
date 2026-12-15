import Card from './components/Card.jsx'
import ActionButton from './components/ActionButton.jsx'

const App = () => {
  return (
    <>
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-6 p-6">
      <h1 className="text-3xl font-bold text-gray-900">Student Information</h1>

      <Card title="Student Details">
        <p>Name: Dhanush</p>
        <p>Course: MERN Stack</p>
      </Card>

      <Card title="Class Timing">
        <p>12 PM to 2 PM</p>
      </Card>

      <div className="flex gap-4">
        <ActionButton variant="primary">Delete</ActionButton>
        <ActionButton variant="danger">Save</ActionButton>
      </div>
    </main>
    </>
  )
}

export default App
