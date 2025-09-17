
import { useState } from 'react';
import './App.css';

function App() {
  const [completed, setCompleted] = useState(0);
  const [hold, setHold] = useState(0);
  const [road, setRoad] = useState(0);
  return (
    <div className="main">
      <div className='top-bar'>
        <div className='on-road'>
          <p className='top-content'> {road} - On Road</p>
        </div>
        <div className='completed'>
          <p className='top-content'> {completed} - Completed</p>
        </div>
        <div className='on-hold'>
          <p className='top-content'> {hold} - On Hold</p>
        </div>
      </div>
    </div>
  );
}

export default App;
