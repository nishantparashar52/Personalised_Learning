import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Homework from './pages/Homework.jsx';
import QuestionFlow from './pages/QuestionFlow.jsx';
import Summary from './pages/Summary.jsx';
import Leaderboard from './pages/Leaderboard.jsx';
import ConceptCard from './pages/ConceptCard.jsx';

export default function App(){
  return (
    <div className='min-h-screen'>
      <Navbar />
      <main className='max-w-5xl mx-auto p-4'>
        <Routes>
          <Route path='/' element={<Homework />} />
          <Route path='/homework' element={<Homework />} />
          <Route path='/flow/:id' element={<QuestionFlow />} />
          <Route path='/summary' element={<Summary />} />
          <Route path='/leaderboard' element={<Leaderboard />} />
          <Route path='/concept/:id' element={<ConceptCard />} />
        </Routes>
      </main>
    </div>
  );
}
