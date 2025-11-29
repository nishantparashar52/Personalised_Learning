import { Link } from 'react-router-dom';
export default function Navbar(){
  return (
    <header className='bg-white shadow-sm'>
      <div className='max-w-5xl mx-auto p-4 flex items-center justify-between'>
        <Link to='/' className='text-xl font-semibold'>Learning Platform</Link>
        <nav className='flex items-center gap-4'>
          <Link to='/homework' className='hover:text-blue-600'>Homework</Link>
          <Link to='/leaderboard' className='hover:text-blue-600'>Leaderboard</Link>
        </nav>
      </div>
    </header>
  );
}
