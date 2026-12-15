import Nav from '../sections/Nav';
import { Outlet } from 'react-router';

function Main() {
  return (
    <div className='h-full bg-surface'>
      <Nav />
      <Outlet />
    </div>
  );
}

export default Main;
