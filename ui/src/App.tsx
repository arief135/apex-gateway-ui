import { useState } from 'react'
import ApiGatewayDashboard from './dashboard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <ApiGatewayDashboard />
)
}

export default App
