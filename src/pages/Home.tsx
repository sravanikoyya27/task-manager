import Header from '../components/Header'
import AddTaskForm from '../components/AddTaskForm'
import TaskList from '../components/TaskList'
import './Home.css'

interface HomeProps {
  email?: string
  onSignOut: () => void
}

function Home({ email, onSignOut }: HomeProps) {
  return (
    <main>
      <Header email={email} onSignOut={onSignOut} />
      <div className="home__content">
        <AddTaskForm />
        <TaskList />
      </div>
    </main>
  )
}

export default Home
