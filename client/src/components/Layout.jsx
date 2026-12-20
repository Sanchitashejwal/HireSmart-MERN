import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BriefcaseBusiness, LayoutDashboard, LogOut, PlusCircle, UserRound } from 'lucide-react';
import { useAuth } from '../AuthContext';
export default function Layout({ children }) {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  return <div className="app-shell">
    <header className="topbar"><Link to="/" className="brand"><span className="brand-mark"><BriefcaseBusiness size={19}/></span>hire<span>smart</span></Link>
      <nav><NavLink to="/">Explore jobs</NavLink>{user && <NavLink to="/dashboard">Dashboard</NavLink>}</nav>
      <div className="top-actions">{user ? <><span className="user-chip"><span className="avatar">{user.name?.[0]?.toUpperCase()}</span>{user.name.split(' ')[0]}</span><button className="btn btn-ghost btn-small" onClick={()=>{logout();navigate('/')}}><LogOut size={15}/> Sign out</button></> : <><Link className="btn btn-ghost btn-small" to="/login">Log in</Link><Link className="btn btn-primary btn-small" to="/register">Get started</Link></>}</div>
    </header><main>{children}</main><footer>© {new Date().getFullYear()} HireSmart <span>Built for better hiring.</span></footer>
  </div>;
}
