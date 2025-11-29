export default function ProgressBar({ current=0, total=0 }){
  const pct = total ? Math.round((current/total)*100) : 0;
  return (
    <div className='w-full bg-gray-200 rounded-full h-3'>
      <div className='bg-blue-600 h-3 rounded-full' style={{ width: pct + '%' }}></div>
      <div className='text-xs text-gray-600 mt-1'>Question {current} of {total}</div>
    </div>
  );
}
