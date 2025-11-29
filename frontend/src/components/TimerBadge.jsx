import { useEffect, useState } from 'react';
export default function TimerBadge(){
  const [sec, setSec] = useState(0);
  useEffect(()=>{ const t = setInterval(()=>setSec(s=>s+1), 1000); return ()=>clearInterval(t); },[]);
  return <span className='inline-block bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs'>Time: {sec}s</span>;
}
