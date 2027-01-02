import Nav from '../sections/Nav';
import { Outlet } from 'react-router';

function Main() {
  return (
    <div className='min-h-screen bg-surface text-ink'>
      <Nav />
      <Outlet />
    </div>
  );
}

export default Main;
