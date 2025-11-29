import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

export default function ConceptCard(){
  const { id } = useParams(); // conceptId
  const [card, setCard] = useState(null);
  useEffect(()=>{
    axios.get(import.meta.env.VITE_API_BASE + '/cards/by-concept/' + id)
      .then(res => setCard(res.data))
      .catch(() => setCard(null));
  },[id]);

  if (!card) return <p className='text-gray-600'>Loading concept card...</p>;

  return (
    <div className='max-w-2xl mx-auto space-y-4'>
      <div className='bg-white p-5 rounded-2xl shadow'>
        <h2 className='text-2xl font-bold'>{card.title}</h2>
        <p className='mt-2 text-gray-700'>{card.summary}</p>
        {card.mnemonic && (
          <div className='mt-3 bg-blue-50 border border-blue-200 rounded p-3'>
            <span className='font-semibold'>Mnemonic: </span>{card.mnemonic}
          </div>
        )}
        <div className='mt-3'>
          <h3 className='font-semibold'>Real-world examples</h3>
          <ul className='list-disc pl-6'>
            {card.examples?.map((e, i)=> <li key={i}>{e}</li>)}
          </ul>
        </div>
        <div className='mt-3 bg-yellow-50 border border-yellow-200 rounded p-3'>
          <span className='font-semibold'>Common misconception: </span>
          <span>{card.misconceptionFix}</span>
        </div>
        {card.tips?.length ? (
          <div className='mt-3'>
            <h3 className='font-semibold'>Quick tips</h3>
            <ul className='list-disc pl-6'>
              {card.tips.map((t,i)=> <li key={i}>{t}</li>)}
            </ul>
          </div>
        ) : null}
      </div>
      <div className='flex gap-3 justify-center'>
        <Link to='/homework' className='bg-gray-200 px-4 py-2 rounded'>Back to Homework</Link>
        <Link to={`/flow/DEMO1?level=hard`} className='bg-purple-600 text-white px-4 py-2 rounded'>Try harder questions</Link>
      </div>
    </div>
  );
}
