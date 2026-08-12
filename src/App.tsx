import { useAuthenticator } from '@aws-amplify/ui-react'
import Home from './pages/Home'

function App() {
  const { user, signOut } = useAuthenticator((context) => [context.user])

  const email = user?.signInDetails?.loginId

  return <Home email={email} onSignOut={signOut} />
}

export default App
