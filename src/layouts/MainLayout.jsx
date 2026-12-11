import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';

export default function MainLayout({ children }) {
  return (
    <div className="app-layout">
      <Sidebar />
      <Topbar />
      <main className="app-main">{children}</main>
    </div>
  );
}