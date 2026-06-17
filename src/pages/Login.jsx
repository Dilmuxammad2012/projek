import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  LogIn, 
  Trophy,
  ArrowRight,
  UserPlus,
  User,
  X,
  CheckCircle,
} from "lucide-react";

const Login = () => {
  const navigate = useNavigate();

  // Login states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Register states
  const [showRegister, setShowRegister] = useState(false);
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [isRegLoading, setIsRegLoading] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Пожалуйста, заполните все поля");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const user = {
        id: 1,
        email,
        name: email.split("@")[0],
        avatar: `https://ui-avatars.com/api/?name=${email.split("@")[0]}&background=10b981&color=fff`,
        role: "user",
      };

      localStorage.setItem("user", JSON.stringify(user));
      toast.success("Добро пожаловать!");
      navigate("/");
      setIsLoading(false);
    }, 1500);
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!regName || !regEmail || !regPassword || !regConfirmPassword) {
      toast.error("Пожалуйста, заполните все поля");
      return;
    }

    if (regPassword !== regConfirmPassword) {
      toast.error("Пароли не совпадают");
      return;
    }

    if (regPassword.length < 6) {
      toast.error("Пароль должен быть не менее 6 символов");
      return;
    }

    if (!agreeTerms) {
      toast.error("Примите условия использования");
      return;
    }

    setIsRegLoading(true);

    setTimeout(() => {
      const user = {
        id: Date.now(),
        email: regEmail,
        name: regName,
        avatar: `https://ui-avatars.com/api/?name=${regName}&background=10b981&color=fff`,
        role: "user",
      };

      localStorage.setItem("user", JSON.stringify(user));
      toast.success("Регистрация прошла успешно!");
      setShowRegister(false);
      navigate("/");
      setIsRegLoading(false);
    }, 1500);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0f', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      {/* Background Effects */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        background: 'linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 50%, #0f172a 100%)',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          top: '-50%',
          left: '-50%',
          width: '200%',
          height: '200%',
          background: 'radial-gradient(circle at 20% 80%, rgba(16, 185, 129, 0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.08) 0%, transparent 50%)',
          animation: 'bgFloat 20s ease-in-out infinite',
        }} />
      </div>

      <style>{`
        @keyframes bgFloat {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(30px, -30px) rotate(1deg); }
          66% { transform: translate(-20px, 20px) rotate(-1deg); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>

      <div style={{ width: '100%', maxWidth: '420px', padding: '0 16px', position: 'relative', zIndex: 10 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px', animation: 'fadeIn 0.6s ease-out' }}>
          <div style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            width: '72px', 
            height: '72px', 
            borderRadius: '20px', 
            background: 'linear-gradient(135deg, #10b981, #8b5cf6)',
            marginBottom: '20px',
            boxShadow: '0 8px 32px rgba(16, 185, 129, 0.3)',
          }}>
            <Trophy style={{ width: '36px', height: '36px', color: 'white' }} />
          </div>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: 'white', margin: 0, letterSpacing: '-0.5px' }}>
            Live<span style={{ color: '#10b981' }}>Match</span>
          </h1>
          <p style={{ color: '#6b7280', marginTop: '8px', fontSize: '15px' }}>
            Футбольный матч-центр и агрегатор трансляций
          </p>
        </div>

        {/* Login Card */}
        <div style={{ 
          background: 'rgba(19, 19, 31, 0.85)', 
          backdropFilter: 'blur(16px)', 
          border: '1px solid rgba(42, 42, 58, 0.8)', 
          borderRadius: '20px', 
          padding: '36px',
          animation: 'slideIn 0.5s ease-out',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        }}>
          <h2 style={{ fontSize: '22px', fontWeight: 'bold', color: 'white', marginBottom: '28px', textAlign: 'center' }}>
            Вход в аккаунт
          </h2>

          <form onSubmit={handleLogin}>
            {/* Email */}
            <div style={{ marginBottom: '18px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#9ca3af', marginBottom: '8px' }}>
                Email
              </label>
              <div style={{ position: 'relative' }}>
                <Mail style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', width: '18px', height: '18px', color: '#6b7280' }} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  style={{
                    width: '100%',
                    padding: '14px 16px 14px 46px',
                    borderRadius: '12px',
                    fontSize: '15px',
                    color: 'white',
                    background: 'rgba(10, 10, 15, 0.6)',
                    border: '1px solid rgba(42, 42, 58, 0.8)',
                    outline: 'none',
                    boxSizing: 'border-box',
                    transition: 'all 0.3s ease',
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'rgba(16, 185, 129, 0.5)'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(42, 42, 58, 0.8)'}
                />
              </div>
            </div>

            {/* Password */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#9ca3af', marginBottom: '8px' }}>
                Пароль
              </label>
              <div style={{ position: 'relative' }}>
                <Lock style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', width: '18px', height: '18px', color: '#6b7280' }} />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  style={{
                    width: '100%',
                    padding: '14px 46px 14px 46px',
                    borderRadius: '12px',
                    fontSize: '15px',
                    color: 'white',
                    background: 'rgba(10, 10, 15, 0.6)',
                    border: '1px solid rgba(42, 42, 58, 0.8)',
                    outline: 'none',
                    boxSizing: 'border-box',
                    transition: 'all 0.3s ease',
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'rgba(16, 185, 129, 0.5)'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(42, 42, 58, 0.8)'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', cursor: 'pointer', color: '#6b7280', padding: 0 }}
                >
                  {showPassword ? <EyeOff style={{ width: '18px', height: '18px' }} /> : <Eye style={{ width: '18px', height: '18px' }} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '12px',
                fontSize: '15px',
                fontWeight: 600,
                color: 'white',
                background: 'linear-gradient(135deg, #10b981, #059669)',
                border: 'none',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                opacity: isLoading ? 0.7 : 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 16px rgba(16, 185, 129, 0.3)',
              }}
              onMouseEnter={(e) => { if(!isLoading) e.target.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; }}
            >
              {isLoading ? (
                <div style={{ width: '20px', height: '20px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
              ) : (
                <>
                  <LogIn style={{ width: '20px', height: '20px' }} />
                  Войти
                </>
              )}
            </button>
          </form>

          {/* Register Link */}
          <p style={{ textAlign: 'center', fontSize: '15px', color: '#6b7280', marginTop: '24px' }}>
            Нет аккаунта?{" "}
            <button 
              onClick={() => setShowRegister(true)}
              style={{ 
                color: '#10b981', 
                cursor: 'pointer', 
                background: 'none', 
                border: 'none', 
                fontSize: '15px',
                fontWeight: 500,
                padding: 0,
                textDecoration: 'underline',
                textUnderlineOffset: '3px',
              }}
            >
              Зарегистрироваться
            </button>
          </p>
        </div>

        {/* Back to Home */}
        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#6b7280', textDecoration: 'none', transition: 'color 0.3s' }}>
            <ArrowRight style={{ width: '16px', height: '16px', transform: 'rotate(180deg)' }} />
            Вернуться на главную
          </Link>
        </div>
      </div>

      {/* Register Modal */}
      {showRegister && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(0, 0, 0, 0.7)',
          backdropFilter: 'blur(8px)',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px',
          animation: 'fadeIn 0.3s ease-out',
        }}>
          <div style={{
            background: 'rgba(19, 19, 31, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(42, 42, 58, 0.8)',
            borderRadius: '20px',
            padding: '36px',
            width: '100%',
            maxWidth: '440px',
            maxHeight: '90vh',
            overflowY: 'auto',
            position: 'relative',
            animation: 'slideIn 0.3s ease-out',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
          }}>
            {/* Close Button */}
            <button
              onClick={() => setShowRegister(false)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'rgba(255,255,255,0.05)',
                border: 'none',
                borderRadius: '8px',
                padding: '8px',
                cursor: 'pointer',
                color: '#6b7280',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => { e.target.style.background = 'rgba(255,255,255,0.1)'; e.target.style.color = 'white'; }}
              onMouseLeave={(e) => { e.target.style.background = 'rgba(255,255,255,0.05)'; e.target.style.color = '#6b7280'; }}
            >
              <X style={{ width: '20px', height: '20px' }} />
            </button>

            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '28px' }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
                marginBottom: '16px',
              }}>
                <UserPlus style={{ width: '28px', height: '28px', color: 'white' }} />
              </div>
              <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: 'white', margin: 0 }}>
                Создать аккаунт
              </h2>
              <p style={{ color: '#6b7280', marginTop: '8px', fontSize: '14px' }}>
                Присоединяйтесь к нашему сообществу
              </p>
            </div>

            <form onSubmit={handleRegister}>
              {/* Name */}
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#9ca3af', marginBottom: '6px' }}>
                  Имя
                </label>
                <div style={{ position: 'relative' }}>
                  <User style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', width: '18px', height: '18px', color: '#6b7280' }} />
                  <input
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Ваше имя"
                    style={{
                      width: '100%',
                      padding: '13px 16px 13px 46px',
                      borderRadius: '12px',
                      fontSize: '14px',
                      color: 'white',
                      background: 'rgba(10, 10, 15, 0.6)',
                      border: '1px solid rgba(42, 42, 58, 0.8)',
                      outline: 'none',
                      boxSizing: 'border-box',
                      transition: 'all 0.3s ease',
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'rgba(139, 92, 246, 0.5)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(42, 42, 58, 0.8)'}
                  />
                </div>
              </div>

              {/* Email */}
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#9ca3af', marginBottom: '6px' }}>
                  Email
                </label>
                <div style={{ position: 'relative' }}>
                  <Mail style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', width: '18px', height: '18px', color: '#6b7280' }} />
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="your@email.com"
                    style={{
                      width: '100%',
                      padding: '13px 16px 13px 46px',
                      borderRadius: '12px',
                      fontSize: '14px',
                      color: 'white',
                      background: 'rgba(10, 10, 15, 0.6)',
                      border: '1px solid rgba(42, 42, 58, 0.8)',
                      outline: 'none',
                      boxSizing: 'border-box',
                      transition: 'all 0.3s ease',
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'rgba(139, 92, 246, 0.5)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(42, 42, 58, 0.8)'}
                  />
                </div>
              </div>

              {/* Password */}
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#9ca3af', marginBottom: '6px' }}>
                  Пароль
                </label>
                <div style={{ position: 'relative' }}>
                  <Lock style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', width: '18px', height: '18px', color: '#6b7280' }} />
                  <input
                    type={showRegPassword ? "text" : "password"}
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Минимум 6 символов"
                    style={{
                      width: '100%',
                      padding: '13px 46px 13px 46px',
                      borderRadius: '12px',
                      fontSize: '14px',
                      color: 'white',
                      background: 'rgba(10, 10, 15, 0.6)',
                      border: '1px solid rgba(42, 42, 58, 0.8)',
                      outline: 'none',
                      boxSizing: 'border-box',
                      transition: 'all 0.3s ease',
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'rgba(139, 92, 246, 0.5)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(42, 42, 58, 0.8)'}
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegPassword(!showRegPassword)}
                    style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', cursor: 'pointer', color: '#6b7280', padding: 0 }}
                  >
                    {showRegPassword ? <EyeOff style={{ width: '18px', height: '18px' }} /> : <Eye style={{ width: '18px', height: '18px' }} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div style={{ marginBottom: '18px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#9ca3af', marginBottom: '6px' }}>
                  Подтвердите пароль
                </label>
                <div style={{ position: 'relative' }}>
                  <Lock style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', width: '18px', height: '18px', color: '#6b7280' }} />
                  <input
                    type={showRegPassword ? "text" : "password"}
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    placeholder="Повторите пароль"
                    style={{
                      width: '100%',
                      padding: '13px 16px 13px 46px',
                      borderRadius: '12px',
                      fontSize: '14px',
                      color: 'white',
                      background: 'rgba(10, 10, 15, 0.6)',
                      border: '1px solid rgba(42, 42, 58, 0.8)',
                      outline: 'none',
                      boxSizing: 'border-box',
                      transition: 'all 0.3s ease',
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'rgba(139, 92, 246, 0.5)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(42, 42, 58, 0.8)'}
                  />
                </div>
              </div>

              {/* Terms */}
              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', cursor: 'pointer' }}>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '6px',
                    border: agreeTerms ? '2px solid #8b5cf6' : '2px solid rgba(42, 42, 58, 0.8)',
                    background: agreeTerms ? 'linear-gradient(135deg, #8b5cf6, #6366f1)' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    marginTop: '2px',
                    transition: 'all 0.3s ease',
                  }}>
                    {agreeTerms && <CheckCircle style={{ width: '14px', height: '14px', color: 'white' }} />}
                  </div>
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    style={{ display: 'none' }}
                  />
                  <span style={{ fontSize: '13px', color: '#6b7280', lineHeight: '1.5' }}>
                    Я согласен с{" "}
                    <span style={{ color: '#8b5cf6', cursor: 'pointer' }}>условиями использования</span>
                    {" "}и{" "}
                    <span style={{ color: '#8b5cf6', cursor: 'pointer' }}>политикой конфиденциальности</span>
                  </span>
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isRegLoading}
                style={{
                  width: '100%',
                  padding: '14px',
                  borderRadius: '12px',
                  fontSize: '15px',
                  fontWeight: 600,
                  color: 'white',
                  background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
                  border: 'none',
                  cursor: isRegLoading ? 'not-allowed' : 'pointer',
                  opacity: isRegLoading ? 0.7 : 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 16px rgba(139, 92, 246, 0.3)',
                }}
                onMouseEnter={(e) => { if(!isRegLoading) e.target.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; }}
              >
                {isRegLoading ? (
                  <div style={{ width: '20px', height: '20px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                ) : (
                  <>
                    <UserPlus style={{ width: '20px', height: '20px' }} />
                    Зарегистрироваться
                  </>
                )}
              </button>
            </form>

            {/* Login Link */}
            <p style={{ textAlign: 'center', fontSize: '14px', color: '#6b7280', marginTop: '20px' }}>
              Уже есть аккаунт?{" "}
              <button 
                onClick={() => setShowRegister(false)}
                style={{ 
                  color: '#10b981', 
                  cursor: 'pointer', 
                  background: 'none', 
                  border: 'none', 
                  fontSize: '14px',
                  fontWeight: 500,
                  padding: 0,
                }}
              >
                Войти
              </button>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
