import { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import ProgressBar from '../components/ProgressBar.jsx';
import TimerBadge from '../components/TimerBadge.jsx';

export default function QuestionFlow(){
  const { id } = useParams(); // assignmentId
  const [searchParams] = useSearchParams();
  const level = searchParams.get('level');
  const navigate = useNavigate();
  const [assignment, setAssignment] = useState(null);
  const [idx, setIdx] = useState(0);
  const startRef = useRef(Date.now());
  const telemetry = useRef([]);

  useEffect(()=>{
    axios.get(import.meta.env.VITE_API_BASE + '/assignments/' + id)
      .then(res=>{ setAssignment(res.data); startRef.current = Date.now(); })
      .catch(()=>setAssignment(null));
  },[id]);

  const recordAndNext = (value, skipped=false)=>{
    const q = assignment.questionIds[idx];
    const end = Date.now();
    const timeTakenSec = Math.round((end - startRef.current)/1000);
    telemetry.current.push({ questionId: q._id, difficulty: q.difficulty || 1, timeTakenSec, skipped, value: value ?? '' });
    if (idx + 1 < assignment.questionIds.length){ setIdx(i=>i+1); startRef.current = Date.now(); }
    else { submitAll(); }
  };

  const submitAll = async ()=>{
    try{
      const res = await axios.post(import.meta.env.VITE_API_BASE + '/submissions', {
        assignmentId: id,
        studentId: '000000000000000000000002',
        answers: telemetry.current
      });
      navigate('/summary', { state: {
        score: res.data.autoScore,
        totalTimeSec: res.data.totalTimeSec,
        difficultyStats: res.data.difficultyStats,
        nextStep: res.data.nextStep,
        badge: res.data.mastery ? 'Concept Master' : null,
        assignmentId: id,
        conceptId: assignment?.conceptId || null
      }});
    } catch(e){
      navigate('/summary', { state: { score: 0 } });
    }
  };

  if (!assignment) return <p>Loading...</p>;
  let questions = assignment.questionIds || [];
  if (level === 'hard') { questions = questions.filter(q => (q.difficulty || 1) >= 4); }
  const q = questions[idx]; const total = questions.length;

  return (
    <div className='space-y-4'>
      <ProgressBar current={idx+1} total={total} />
      <div className='flex items-center justify-between'>
        <h2 className='text-xl font-semibold'>Question {idx+1}</h2>
        <TimerBadge />
      </div>
      <div className='bg-white p-4 rounded shadow'>
        <div className='text-sm text-gray-500'>{q.type} • Difficulty {q.difficulty || 1} • {q.concept}</div>
        <p className='mt-2'>{q.prompt}</p>
        {q.options?.length ? (
          <div className='mt-4 grid grid-cols-1 md:grid-cols-2 gap-3'>
            {q.options.map((o,i)=> (
              <button key={i} onClick={()=>recordAndNext(o.value)} className='bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded p-3 text-left'>
                {o.label}
              </button>
            ))}
          </div>
        ) : (
          <div className='mt-4'>
            <input className='border p-2 rounded w-full' placeholder='Type your answer' onKeyDown={(e)=>{ if(e.key==='Enter') recordAndNext(e.currentTarget.value); }} />
            <button onClick={()=>recordAndNext(document.querySelector('input').value)} className='mt-2 bg-blue-600 text-white px-4 py-2 rounded'>Submit Answer</button>
          </div>
        )}
      </div>
      <div className='flex justify-end gap-2'>
        <button onClick={()=>recordAndNext('', true)} className='bg-gray-200 px-4 py-2 rounded'>Skip</button>
      </div>
    </div>
  );
}
