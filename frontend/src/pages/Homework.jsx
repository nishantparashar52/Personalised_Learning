import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Homework(){
  const [assignments, setAssignments] = useState([]);
  const classroomId = '000000000000000000000001';
  useEffect(()=>{
    axios.get(import.meta.env.VITE_API_BASE + '/assignments/classroom/' + classroomId)
      .then(r=>setAssignments(r.data))
      .catch(()=>setAssignments([]));
  },[]);

  return (
    <div>
      <h2 className='text-2xl font-semibold'>Homework</h2>
      <ul className='mt-4 space-y-3'>
        {assignments.map(a=> (
          <li key={a._id} className='bg-white p-3 rounded shadow flex items-center justify-between'>
            <div>
              <div className='font-semibold'>{a.title}</div>
              <div className='text-xs text-gray-600'>Due: {new Date(a.dueAt).toLocaleString()}</div>
            </div>
            <Link to={`/flow/${a._id}`} className='bg-green-600 text-white px-3 py-1 rounded'>Attempt</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
