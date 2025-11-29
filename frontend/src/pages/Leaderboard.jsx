import { useEffect, useState } from 'react';
export default function Leaderboard(){
  const [data, setData] = useState([]);
  useEffect(()=>{ setData([{ name:'Riya', score:92, badge:'Concept Master' },{ name:'Arjun', score:78, badge:'Fast Learner' },{ name:'Sam', score:65, badge:'Explorer' }]); },[]);
  return (
    <div>
      <h2 className='text-2xl font-semibold'>Leaderboard</h2>
      <ul className='mt-4 space-y-2'>
        {data.map((row,i)=> (
          <li key={i} className='bg-white p-3 rounded shadow flex items-center justify-between'>
            <div className='flex items-center gap-3'>
              <span className='inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white'>{i+1}</span>
              <div>
                <div className='font-semibold'>{row.name}</div>
                <div className='text-xs text-gray-600'>{row.badge}</div>
              </div>
            </div>
            <div className='text-lg font-bold'>{row.score}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
