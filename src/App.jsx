import { format } from 'date-fns'
import './App.css'

function App() {
  
  const time = format(new Date, "HH:mm:ss");
  const [hour, minute, second] = time.split(':');
  
  return (
  <div>
    <p id='date'>{format(new Date(), "dd MMM y")}</p>
    <p id='time'><strong id='hours'>{hour}</strong>:{minute}:{second}</p>
  </div>
  )
}
export default App
