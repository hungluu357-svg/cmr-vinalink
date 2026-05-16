import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function Layout() {
  return (
    <>
      <Sidebar />
      <Header />
      <main className="ml-[240px] p-container-padding max-w-[1440px]">
        <Outlet />
      </main>
    </>
  );
}
