import react, { useState } from 'react';

function Counter() {
    const [color, setColor] = useState('red');
  return (
    <div>
      <h1>My favorite color is {color}!</h1>
      <button className='bg-yellow-300 p-2 text-blue-300 rounded-full'
      type="button" onClick={() => setColor('blue')}>
        Blue
      </button>
    </div>
  )
}

export default Counter
