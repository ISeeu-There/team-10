import React, { useState, useEffect } from 'react';
import { ClubBadge } from './ClubBadge';
import { 
  User, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  ArrowUpRight, 
  Check, 
  X, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import loginPlayerHero from '../assets/login-player-hero.jpg';
import signupStadiumHero from '../assets/signup-stadium-hero.jpg';

import { 
  loginUser, 
  registerUser, 
  loginWithSocial, 
  UserSession 
} from '../utils/authStorage';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: 'login' | 'signup';
  onClose: () => void;
  onLoginSuccess?: (user: { name: string; email: string }) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode = 'login',
  onClose,
  onLoginSuccess,
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [showPassword, setShowPassword] = useState(false);

  // Form states - Login
  const [loginEmailOrUser, setLoginEmailOrUser] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  // Form states - Signup
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupUsername, setSignupUsername] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'success' | 'info' | 'error'>('success');

  // Sync mode when initialMode changes
  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToastMessage(message);
    setToastType(type);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Password criteria check
  const hasMinLength = signupPassword.length >= 8;
  const hasUppercase = /[A-Z]/.test(signupPassword);
  const hasNumber = /[0-9]/.test(signupPassword);

  const handleFillDemo = () => {
    setLoginEmailOrUser('captain@streetteam.fc');
    setLoginPassword('Password123');
    showToast('Demo credentials loaded!', 'info');
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmailOrUser.trim() || !loginPassword.trim()) {
      showToast('Please enter your email/username and password.', 'error');
      return;
    }

    const result = loginUser(loginEmailOrUser, loginPassword, rememberMe);
    if (!result.success) {
      showToast(result.message, 'error');
      return;
    }

    showToast(result.message, 'success');
    if (onLoginSuccess && result.session) {
      onLoginSuccess({
        name: result.session.name,
        email: result.session.email,
      });
    }
    setTimeout(() => {
      onClose();
    }, 1000);
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !signupEmail.trim() || !signupUsername.trim() || !signupPassword.trim()) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }
    if (!hasMinLength || !hasUppercase || !hasNumber) {
      showToast('Please fulfill all password requirements.', 'error');
      return;
    }
    if (!agreeTerms) {
      showToast('Please accept the Terms of Service & Privacy Policy.', 'error');
      return;
    }

    const result = registerUser({
      firstName,
      lastName,
      email: signupEmail,
      username: signupUsername,
      password: signupPassword,
    });

    if (!result.success) {
      showToast(result.message, 'error');
      return;
    }

    // Auto-login newly registered user
    const loginResult = loginUser(signupEmail, signupPassword, true);
    showToast(result.message, 'success');
    if (onLoginSuccess && loginResult.session) {
      onLoginSuccess({
        name: loginResult.session.name,
        email: loginResult.session.email,
      });
    }
    setTimeout(() => {
      onClose();
    }, 1000);
  };

  const handleSocialAuth = (provider: 'Google' | 'Apple') => {
    showToast(`Connecting with ${provider}...`, 'info');
    setTimeout(() => {
      const session = loginWithSocial(provider);
      showToast(`Authenticated with ${provider}! Welcome to the club.`, 'success');
      if (onLoginSuccess) {
        onLoginSuccess({
          name: session.name,
          email: session.email,
        });
      }
      setTimeout(onClose, 1000);
    }, 800);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 lg:p-8 bg-black/85 backdrop-blur-md overflow-y-auto"
        onClick={onClose}
      >
        {/* Toast alert notification */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className={`fixed top-5 z-50 flex items-center gap-2.5 px-5 py-3 rounded-xl shadow-2xl border text-sm font-medium ${
                toastType === 'success'
                  ? 'bg-zinc-900 border-red-500/50 text-white shadow-[0_0_20px_rgba(225,29,72,0.35)]'
                  : toastType === 'error'
                  ? 'bg-zinc-900 border-red-600 text-red-300'
                  : 'bg-zinc-900 border-zinc-700 text-zinc-200'
              }`}
            >
              {toastType === 'success' && <CheckCircle2 className="w-4 h-4 text-red-500" />}
              {toastType === 'error' && <AlertCircle className="w-4 h-4 text-red-500" />}
              {toastType === 'info' && <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />}
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Outer Frame Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-[1040px] my-auto bg-[#0a0b0e] border border-zinc-800/80 rounded-2xl md:rounded-3xl p-3 sm:p-6 md:p-8 shadow-[0_25px_70px_rgba(0,0,0,0.9),0_0_80px_rgba(225,29,72,0.12)] overflow-hidden"
        >
          {/* Ambient red lighting glow in corners */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-red-800/8 rounded-full blur-[100px] pointer-events-none" />

          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-3 right-3 sm:top-5 sm:right-5 z-30 p-2 rounded-full bg-zinc-900/80 border border-zinc-700/60 text-zinc-400 hover:text-white hover:border-red-500 hover:bg-zinc-800 transition-all cursor-pointer"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Top Club Header Badge & Title */}
          <header className="flex items-center justify-center gap-3 mb-4 sm:mb-6 select-none">
            <ClubBadge team="STREET TEAM" size="md" className="hover:scale-105 transition-transform shrink-0" />
            <div className="flex flex-col text-left">
              <span className="font-heading text-lg sm:text-xl font-bold tracking-wider text-white leading-tight">
                STREET TEAM
              </span>
              <span className="text-[10px] sm:text-xs tracking-[0.25em] text-zinc-400 font-semibold uppercase">
                FOOTBALL CLUB
              </span>
            </div>
          </header>

          {/* Inner 2-Column Split Card Container */}
          <div className="relative w-full rounded-xl sm:rounded-2xl border border-zinc-800/90 bg-[#101116] overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[560px]">
            
            {/* Left Visual Panel: Football player or Glowing ST Pitch */}
            <div className="relative md:col-span-5 lg:col-span-5 min-h-[220px] sm:min-h-[280px] md:min-h-[580px] overflow-hidden flex flex-col justify-end p-6 sm:p-8 select-none">
              {/* Background visual image */}
              <div className="absolute inset-0 z-0">
                <img
                  src={mode === 'login' ? loginPlayerHero : signupStadiumHero}
                  alt={mode === 'login' ? 'Street Team Player 10' : 'Street Team Stadium'}
                  className="w-full h-full object-cover object-center transition-all duration-700 scale-105"
                />
                {/* Dark atmospheric overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#101116] via-[#101116]/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#101116]/80 hidden md:block" />
                <div className="absolute inset-0 bg-black/20" />
              </div>

              {/* Glowing Red outline ST watermark effect in visual side */}
              <div className="absolute top-6 left-6 pointer-events-none opacity-30">
                <div className="w-10 h-10 border border-red-500/40 rounded-lg flex items-center justify-center">
                  <span className="font-heading text-red-500 font-black text-sm">ST</span>
                </div>
              </div>

              {/* Bottom Typography on Visual Panel */}
              <div className="relative z-10">
                {mode === 'login' ? (
                  <motion.div
                    key="login-hero-text"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-black tracking-wide text-white leading-none">
                      PLAY. TRAIN. WIN.
                    </h2>
                    <div className="font-heading text-2xl sm:text-3xl lg:text-4xl font-black tracking-wide text-red-500 leading-none mt-1 drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]">
                      TOGETHER.
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-300/90 mt-2 font-light leading-snug">
                      Join the Street Team community and live the game.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="signup-hero-text"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-black tracking-wide text-white leading-none">
                      BECOME PART OF
                    </h2>
                    <div className="font-heading text-2xl sm:text-3xl lg:text-4xl font-black tracking-wide text-red-500 leading-none mt-1 drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]">
                      THE TEAM.
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-300/90 mt-2 font-light leading-snug">
                      Create your account and start your football journey.
                    </p>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Right Form Panel */}
            <div className="relative md:col-span-7 lg:col-span-7 p-5 sm:p-7 lg:p-9 flex flex-col justify-center bg-[#101116]">
              
              {/* Header Titles */}
              <div className="mb-5 sm:mb-6">
                <span className="text-[11px] font-bold text-red-500 tracking-[0.2em] uppercase block mb-1">
                  {mode === 'login' ? 'WELCOME BACK' : 'JOIN THE CLUB'}
                </span>
                <h1 className="font-heading text-3xl sm:text-4xl font-black text-white tracking-wide uppercase leading-none">
                  {mode === 'login' ? 'LOG IN' : 'SIGN UP'}
                </h1>
                <div className="flex items-center justify-between gap-2 mt-1.5 flex-wrap">
                  <p className="text-xs sm:text-sm text-zinc-400">
                    {mode === 'login' 
                      ? 'Access your account and continue' 
                      : 'Create your account to get started'}
                  </p>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={handleFillDemo}
                      className="text-[11px] font-semibold text-red-400 hover:text-red-300 underline underline-offset-2 transition-colors cursor-pointer shrink-0"
                    >
                      Fill Demo Account
                    </button>
                  )}
                </div>
              </div>

              {/* Form Content */}
              {mode === 'login' ? (
                /* ==================== LOG IN FORM ==================== */
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  {/* Email or Username */}
                  <div className="space-y-1.5">
                    <label 
                      htmlFor="login-identifier" 
                      className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider"
                    >
                      EMAIL OR USERNAME
                    </label>
                    <div className="relative flex items-center">
                      <div className="absolute left-3.5 text-zinc-500 pointer-events-none">
                        <User className="w-4 h-4" />
                      </div>
                      <input
                        id="login-identifier"
                        type="text"
                        value={loginEmailOrUser}
                        onChange={(e) => setLoginEmailOrUser(e.target.value)}
                        placeholder="Enter your email or username"
                        className="w-full bg-[#14151b] border border-zinc-800 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/50 transition-all"
                        required
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div className="space-y-1.5">
                    <label 
                      htmlFor="login-password" 
                      className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider"
                    >
                      PASSWORD
                    </label>
                    <div className="relative flex items-center">
                      <div className="absolute left-3.5 text-zinc-500 pointer-events-none">
                        <Lock className="w-4 h-4" />
                      </div>
                      <input
                        id="login-password"
                        type={showPassword ? 'text' : 'password'}
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="w-full bg-[#14151b] border border-zinc-800 rounded-xl pl-10 pr-11 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/50 transition-all"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3.5 text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Remember me & Forgot Password */}
                  <div className="flex items-center justify-between pt-0.5 text-xs sm:text-sm">
                    <label className="flex items-center gap-2 cursor-pointer select-none text-zinc-400 hover:text-zinc-300">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="w-4 h-4 rounded border-zinc-700 bg-zinc-900 text-red-600 accent-red-600 focus:ring-0 focus:ring-offset-0 cursor-pointer"
                      />
                      <span>Remember me</span>
                    </label>

                    <button
                      type="button"
                      onClick={() => showToast('Password reset link sent to your registered email.', 'info')}
                      className="text-red-500 hover:text-red-400 font-medium transition-colors cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full mt-2 py-3.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-600 text-white font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_4px_24px_rgba(225,29,72,0.4)] hover:shadow-[0_6px_28px_rgba(225,29,72,0.6)] active:scale-[0.99] transition-all cursor-pointer"
                  >
                    <span>LOG IN</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {/* Divider */}
                  <div className="relative flex items-center justify-center my-4">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-zinc-800/80" />
                    </div>
                    <span className="relative px-3 bg-[#101116] text-[10px] uppercase font-semibold text-zinc-500 tracking-widest">
                      OR CONTINUE WITH
                    </span>
                  </div>

                  {/* Social Buttons */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleSocialAuth('Google')}
                      className="flex items-center justify-center gap-2.5 py-2.5 sm:py-3 px-3 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/60 text-zinc-200 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>
                        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/>
                        <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
                        <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
                      </svg>
                      <span>Google</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSocialAuth('Apple')}
                      className="flex items-center justify-center gap-2.5 py-2.5 sm:py-3 px-3 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/60 text-zinc-200 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.92-2.85-.9.04-1.99.6-2.64 1.35-.57.65-1.07 1.71-.94 2.73 1.01.08 2.04-.49 2.66-1.23z"/>
                      </svg>
                      <span>Apple</span>
                    </button>
                  </div>

                  {/* Switch to Sign up Link */}
                  <div className="pt-2 text-center text-xs sm:text-sm text-zinc-400">
                    <span>Don't have an account? </span>
                    <button
                      type="button"
                      onClick={() => setMode('signup')}
                      className="text-red-500 hover:text-red-400 font-semibold inline-flex items-center gap-0.5 transition-colors cursor-pointer"
                    >
                      <span>Sign up</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              ) : (
                /* ==================== SIGN UP FORM ==================== */
                <form onSubmit={handleSignupSubmit} className="space-y-3.5">
                  {/* First Name & Last Name (2 columns) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label 
                        htmlFor="signup-firstname" 
                        className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider"
                      >
                        FIRST NAME
                      </label>
                      <div className="relative flex items-center">
                        <div className="absolute left-3.5 text-zinc-500 pointer-events-none">
                          <User className="w-4 h-4" />
                        </div>
                        <input
                          id="signup-firstname"
                          type="text"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="Enter your first name"
                          className="w-full bg-[#14151b] border border-zinc-800 rounded-xl pl-10 pr-3 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/50 transition-all"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label 
                        htmlFor="signup-lastname" 
                        className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider"
                      >
                        LAST NAME
                      </label>
                      <div className="relative flex items-center">
                        <div className="absolute left-3.5 text-zinc-500 pointer-events-none">
                          <User className="w-4 h-4" />
                        </div>
                        <input
                          id="signup-lastname"
                          type="text"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder="Enter your last name"
                          className="w-full bg-[#14151b] border border-zinc-800 rounded-xl pl-10 pr-3 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/50 transition-all"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label 
                      htmlFor="signup-email" 
                      className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider"
                    >
                      EMAIL
                    </label>
                    <div className="relative flex items-center">
                      <div className="absolute left-3.5 text-zinc-500 pointer-events-none">
                        <Mail className="w-4 h-4" />
                      </div>
                      <input
                        id="signup-email"
                        type="email"
                        value={signupEmail}
                        onChange={(e) => setSignupEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="w-full bg-[#14151b] border border-zinc-800 rounded-xl pl-10 pr-3 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/50 transition-all"
                        required
                      />
                    </div>
                  </div>

                  {/* Username */}
                  <div className="space-y-1">
                    <label 
                      htmlFor="signup-username" 
                      className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider"
                    >
                      USERNAME
                    </label>
                    <div className="relative flex items-center">
                      <div className="absolute left-3.5 text-zinc-500 pointer-events-none">
                        <User className="w-4 h-4" />
                      </div>
                      <input
                        id="signup-username"
                        type="text"
                        value={signupUsername}
                        onChange={(e) => setSignupUsername(e.target.value)}
                        placeholder="Choose a username"
                        className="w-full bg-[#14151b] border border-zinc-800 rounded-xl pl-10 pr-3 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/50 transition-all"
                        required
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div className="space-y-1">
                    <label 
                      htmlFor="signup-password" 
                      className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider"
                    >
                      PASSWORD
                    </label>
                    <div className="relative flex items-center">
                      <div className="absolute left-3.5 text-zinc-500 pointer-events-none">
                        <Lock className="w-4 h-4" />
                      </div>
                      <input
                        id="signup-password"
                        type={showPassword ? 'text' : 'password'}
                        value={signupPassword}
                        onChange={(e) => setSignupPassword(e.target.value)}
                        placeholder="Create a password"
                        className="w-full bg-[#14151b] border border-zinc-800 rounded-xl pl-10 pr-11 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/50 transition-all"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3.5 text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>

                    {/* Dynamic Password Criteria Badges */}
                    <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px]">
                      <div className={`flex items-center gap-1.5 transition-colors ${
                        hasMinLength ? 'text-red-400 font-medium' : 'text-zinc-500'
                      }`}>
                        <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center border text-[9px] ${
                          hasMinLength ? 'border-red-500 bg-red-950/60 text-red-400' : 'border-zinc-700 bg-zinc-900 text-zinc-600'
                        }`}>
                          {hasMinLength ? <Check className="w-2.5 h-2.5 stroke-[3]" /> : '•'}
                        </div>
                        <span>8+ characters</span>
                      </div>

                      <div className={`flex items-center gap-1.5 transition-colors ${
                        hasUppercase ? 'text-red-400 font-medium' : 'text-zinc-500'
                      }`}>
                        <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center border text-[9px] ${
                          hasUppercase ? 'border-red-500 bg-red-950/60 text-red-400' : 'border-zinc-700 bg-zinc-900 text-zinc-600'
                        }`}>
                          {hasUppercase ? <Check className="w-2.5 h-2.5 stroke-[3]" /> : '•'}
                        </div>
                        <span>1 uppercase</span>
                      </div>

                      <div className={`flex items-center gap-1.5 transition-colors ${
                        hasNumber ? 'text-red-400 font-medium' : 'text-zinc-500'
                      }`}>
                        <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center border text-[9px] ${
                          hasNumber ? 'border-red-500 bg-red-950/60 text-red-400' : 'border-zinc-700 bg-zinc-900 text-zinc-600'
                        }`}>
                          {hasNumber ? <Check className="w-2.5 h-2.5 stroke-[3]" /> : '•'}
                        </div>
                        <span>1 number</span>
                      </div>
                    </div>
                  </div>

                  {/* Agree to Terms Checkbox */}
                  <div className="pt-1">
                    <label className="flex items-start gap-2.5 cursor-pointer select-none text-xs text-zinc-400">
                      <input
                        type="checkbox"
                        checked={agreeTerms}
                        onChange={(e) => setAgreeTerms(e.target.checked)}
                        className="mt-0.5 w-4 h-4 rounded border-zinc-700 bg-zinc-900 text-red-600 accent-red-600 focus:ring-0 cursor-pointer shrink-0"
                      />
                      <span className="leading-snug">
                        I agree to the{' '}
                        <button
                          type="button"
                          onClick={() => showToast('Street Team Official Terms: Play fair, respect the squad.', 'info')}
                          className="text-red-500 hover:text-red-400 font-medium cursor-pointer"
                        >
                          Terms of Service
                        </button>{' '}
                        and{' '}
                        <button
                          type="button"
                          onClick={() => showToast('Street Team Privacy Policy: Your data stays with the club.', 'info')}
                          className="text-red-500 hover:text-red-400 font-medium cursor-pointer"
                        >
                          Privacy Policy
                        </button>
                      </span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full mt-1.5 py-3 px-4 rounded-xl bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-600 text-white font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_4px_24px_rgba(225,29,72,0.4)] hover:shadow-[0_6px_28px_rgba(225,29,72,0.6)] active:scale-[0.99] transition-all cursor-pointer"
                  >
                    <span>CREATE ACCOUNT</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {/* Divider */}
                  <div className="relative flex items-center justify-center my-3">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-zinc-800/80" />
                    </div>
                    <span className="relative px-3 bg-[#101116] text-[10px] uppercase font-semibold text-zinc-500 tracking-widest">
                      OR CONTINUE WITH
                    </span>
                  </div>

                  {/* Social Buttons */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleSocialAuth('Google')}
                      className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/60 text-zinc-200 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>
                        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/>
                        <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
                        <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
                      </svg>
                      <span>Google</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSocialAuth('Apple')}
                      className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/60 text-zinc-200 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.92-2.85-.9.04-1.99.6-2.64 1.35-.57.65-1.07 1.71-.94 2.73 1.01.08 2.04-.49 2.66-1.23z"/>
                      </svg>
                      <span>Apple</span>
                    </button>
                  </div>

                  {/* Switch to Log In Link */}
                  <div className="pt-1 text-center text-xs sm:text-sm text-zinc-400">
                    <span>Already have an account? </span>
                    <button
                      type="button"
                      onClick={() => setMode('login')}
                      className="text-red-500 hover:text-red-400 font-semibold inline-flex items-center gap-0.5 transition-colors cursor-pointer"
                    >
                      <span>Log in</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              )}

            </div>

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
