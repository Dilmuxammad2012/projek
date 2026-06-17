import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  Search,
  Menu,
  X,
  Trophy,
  Circle,
  Swords,
  Car,
  LogOut,
  User,
  ChevronDown,
} from "lucide-react";

const navItems = [
  { path: "/", label: "ЧМ-26", icon: Trophy },
  { path: "/football", label: "Футбол", icon: Circle },
  { path: "/ufc", label: "UFC", icon: Swords },
  { path: "/hockey", label: "Хоккей", icon: Circle },
  { path: "/basketball", label: "Баскетбол", icon: Circle },
  { path: "/tennis", label: "Теннис", icon: Circle },
  { path: "/f1", label: "Формула 1", icon: Car },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [user, setUser] = useState(null);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    toast.info("Вы вышли из аккаунта");
    navigate("/login");
  };

  return (
    <nav style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(19, 19, 31, 0.8)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(42, 42, 58, 0.8)' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, #10b981, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Trophy style={{ width: '20px', height: '20px', color: 'white' }} />
            </div>
            <span style={{ fontSize: '20px', fontWeight: 'bold', color: 'white' }}>
              Live<span style={{ color: '#10b981' }}>Match</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div style={{ display: 'none', alignItems: 'center', gap: '4px' }} className="lg-flex">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: 500,
                    textDecoration: 'none',
                    color: isActive ? '#10b981' : '#9ca3af',
                    background: isActive ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(139, 92, 246, 0.2))' : 'transparent',
                    border: isActive ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid transparent',
                  }}
                >
                  <Icon style={{ width: '16px', height: '16px' }} />
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Right Side */}
          <div style={{ display: 'none', alignItems: 'center', gap: '16px' }} className="md-flex">
            {/* Search */}
            <div style={{ position: 'relative' }}>
              <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', width: '16px', height: '16px', color: '#6b7280' }} />
              <input
                type="text"
                placeholder="Найти команду..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  padding: '8px 16px 8px 40px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  color: 'white',
                  background: 'rgba(19, 19, 31, 0.8)',
                  border: '1px solid rgba(42, 42, 58, 0.8)',
                  width: '192px',
                  outline: 'none',
                }}
              />
            </div>

            {/* User Menu */}
            {user ? (
              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px', borderRadius: '8px', background: 'transparent', border: 'none', cursor: 'pointer', color: 'white' }}
                >
                  <img src={user.avatar} alt={user.name} style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
                  <span style={{ fontSize: '14px' }}>{user.name}</span>
                  <ChevronDown style={{ width: '16px', height: '16px', color: '#9ca3af' }} />
                </button>

                {showUserMenu && (
                  <div style={{ position: 'absolute', right: 0, top: '100%', marginTop: '8px', width: '192px', background: 'rgba(19, 19, 31, 0.95)', backdropFilter: 'blur(12px)', borderRadius: '12px', padding: '8px 0', border: '1px solid rgba(42, 42, 58, 0.8)', zIndex: 100 }}>
                    <div style={{ padding: '8px 16px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <p style={{ fontSize: '14px', fontWeight: 500, color: 'white', margin: 0 }}>{user.name}</p>
                      <p style={{ fontSize: '12px', color: '#6b7280', margin: 0 }}>{user.email}</p>
                    </div>
                    <button
                      onClick={handleLogout}
                      style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', fontSize: '14px', color: '#ef4444', background: 'transparent', border: 'none', cursor: 'pointer' }}
                    >
                      <LogOut style={{ width: '16px', height: '16px' }} />
                      Выйти
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: 600,
                  color: 'white',
                  background: 'linear-gradient(135deg, #10b981, #059669)',
                  textDecoration: 'none',
                }}
              >
                Войти
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            style={{ display: 'block', padding: '8px', color: '#9ca3af', background: 'transparent', border: 'none', cursor: 'pointer' }}
            className="lg-hidden"
          >
            {isMenuOpen ? <X style={{ width: '24px', height: '24px' }} /> : <Menu style={{ width: '24px', height: '24px' }} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div style={{ display: 'block', borderTop: '1px solid rgba(42, 42, 58, 0.8)', background: 'rgba(19, 19, 31, 0.95)', backdropFilter: 'blur(12px)' }} className="lg-hidden">
          <div style={{ padding: '12px 16px' }}>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: 500,
                    textDecoration: 'none',
                    color: isActive ? '#10b981' : '#9ca3af',
                    background: isActive ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(139, 92, 246, 0.2))' : 'transparent',
                    marginBottom: '4px',
                  }}
                >
                  <Icon style={{ width: '16px', height: '16px' }} />
                  {item.label}
                </Link>
              );
            })}
            <div style={{ paddingTop: '8px', borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: '8px' }}>
              {user ? (
                <button
                  onClick={() => { handleLogout(); setIsMenuOpen(false); }}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 12px', fontSize: '14px', color: '#ef4444', background: 'transparent', border: 'none', width: '100%', cursor: 'pointer' }}
                >
                  <LogOut style={{ width: '16px', height: '16px' }} />
                  Выйти
                </button>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 12px', fontSize: '14px', color: '#10b981', textDecoration: 'none' }}
                >
                  <User style={{ width: '16px', height: '16px' }} />
                  Войти
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
