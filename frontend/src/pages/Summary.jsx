import { useLocation, Link } from 'react-router-dom';
export default function Summary(){
  const { state } = useLocation();
  const score = state?.score ?? 0;
  const badge = state?.badge ?? null;
  const totalTimeSec = state?.totalTimeSec ?? null;
  const difficultyStats = state?.difficultyStats ?? null;
  const nextStep = state?.nextStep ?? null;
  const conceptId = state?.conceptId;
  const assignmentId = state?.assignmentId;
  return (
    <div className='text-center space-y-3'>
      <h2 className='text-2xl font-bold'>Summary</h2>
      <p className='mt-2'>Score: {score}</p>
      {totalTimeSec !== null && <p>Total Time: {totalTimeSec}s</p>}
      {difficultyStats && (
        <div className='mx-auto max-w-md text-left bg-white p-4 rounded shadow'>
          <h3 className='font-semibold mb-2'>Difficulty Breakdown</h3>
          <pre className='text-xs bg-gray-50 p-2 rounded'>{JSON.stringify(difficultyStats, null, 2)}</pre>
        </div>
      )}
      {badge ? (
        <p className='mt-2 text-green-700'>Badge unlocked: {badge}</p>
      ) : (
        <p className='mt-2 text-gray-600'>No badge unlocked</p>
      )}
      <p className='text-sm text-gray-700'>{nextStep}</p>
      <div className='mt-4 flex justify-center gap-3'>
        {conceptId && (<Link to={`/concept/${conceptId}`} className='bg-blue-600 text-white px-4 py-2 rounded'>Review Concept Card</Link>)}
        {assignmentId && (<Link to={`/flow/${assignmentId}?level=hard`} className='bg-purple-600 text-white px-4 py-2 rounded'>Try Harder Questions</Link>)}
        <Link to='/homework' className='bg-gray-200 px-4 py-2 rounded'>Back to Homework</Link>
        <Link to='/leaderboard' className='bg-indigo-600 text-white px-4 py-2 rounded'>View Leaderboard</Link>
      </div>
    </div>
  );
}
