import React, { useState, useEffect } from 'react';
import { IgweNaBabaLogo, SpinnerIcon, CheckIcon, ErrorIcon } from './icons';

interface AuthPageProps {
  onAuthSuccess: () => void;
}

type AuthMode = 'login' | 'signup';
type AuthStep = 'credentials' | 'loading' | 'mfa' | 'finalizing';

const AuthPage: React.FC<AuthPageProps> = ({ onAuthSuccess }) => {
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [step, setStep] = useState<AuthStep>('credentials');
  
  // Common fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Signup specific fields
  const [fullName, setFullName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [signupSuccessMessage, setSignupSuccessMessage] = useState<string | null>(null);

  // MFA field
  const [mfaCode, setMfaCode] = useState('');
  
  const [validations, setValidations] = useState({
    length: false,
    uppercase: false,
    number: false,
    specialChar: false,
  });

  const isPasswordValid = Object.values(validations).every(Boolean);
  const passwordsMatch = password === confirmPassword;

  useEffect(() => {
    const validatePassword = (pass: string) => {
      setValidations({
        length: pass.length >= 8,
        uppercase: /[A-Z]/.test(pass),
        number: /[0-9]/.test(pass),
        specialChar: /[^A-Za-z0-9]/.test(pass),
      });
    };
    validatePassword(password);
  }, [password]);
  
  const resetForm = () => {
    setEmail('');
    setPassword('');
    setFullName('');
    setConfirmPassword('');
    setMfaCode('');
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPasswordValid) return;
    
    setStep('loading');
    setTimeout(() => {
      setStep('mfa');
    }, 1500);
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPasswordValid || !passwordsMatch || !fullName) return;
    
    setStep('loading');
    setTimeout(() => {
      setSignupSuccessMessage('Registration successful. Please sign in.');
      setAuthMode('login');
      setStep('credentials');
      resetForm();
    }, 2000);
  };

  const handleMfaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mfaCode.length !== 6) return;
    
    setStep('finalizing');
    setTimeout(() => {
      onAuthSuccess();
    }, 2000);
  };

  const renderValidationItem = (isValid: boolean, text: string) => (
    <div className={`flex items-center text-xs transition-colors ${isValid ? 'text-green-400' : 'text-gray-500'}`}>
      {isValid ? <CheckIcon className="w-4 h-4 mr-2" /> : <ErrorIcon className="w-4 h-4 mr-2" />}
      {text}
    </div>
  );

  const renderLoginStep = () => (
    <form onSubmit={handleLoginSubmit}>
      <h2 className="text-xl font-semibold mb-6">Analyst Authentication</h2>
      {signupSuccessMessage && (
        <div className="bg-green-500/20 text-green-300 text-sm p-3 rounded-md mb-4 border border-green-500">
          {signupSuccessMessage}
        </div>
      )}
      <div className="space-y-4 mb-6">
        <input
          type="email"
          placeholder="Email or Phone"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-gray-900 border border-gray-600 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full bg-gray-900 border border-gray-600 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          required
        />
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-6 text-left">
        {renderValidationItem(validations.length, "8+ characters")}
        {renderValidationItem(validations.uppercase, "1 uppercase")}
        {renderValidationItem(validations.number, "1 number")}
        {renderValidationItem(validations.specialChar, "1 special char")}
      </div>
      <button
        type="submit"
        disabled={!isPasswordValid || !email}
        className="w-full bg-cyan-600 hover:bg-cyan-500 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center"
      >
        Sign In
      </button>
      <p className="text-center text-sm text-gray-400 mt-6">
        Don't have an account?{' '}
        <button type="button" onClick={() => { setAuthMode('signup'); resetForm(); }} className="font-semibold text-cyan-400 hover:underline">
          Sign Up
        </button>
      </p>
    </form>
  );

  const renderSignupStep = () => (
    <form onSubmit={handleSignupSubmit}>
      <h2 className="text-xl font-semibold mb-6">Create Analyst Account</h2>
      <div className="space-y-4 mb-6">
         <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="w-full bg-gray-900 border border-gray-600 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          required
        />
        <input
          type="email"
          placeholder="Email or Phone"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-gray-900 border border-gray-600 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full bg-gray-900 border border-gray-600 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          required
        />
         <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className={`w-full bg-gray-900 border rounded-md px-4 py-3 focus:outline-none focus:ring-2 ${!passwordsMatch && confirmPassword ? 'border-red-500 focus:ring-red-400' : 'border-gray-600 focus:ring-cyan-400'}`}
          required
        />
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-6 text-left">
        {renderValidationItem(validations.length, "8+ characters")}
        {renderValidationItem(validations.uppercase, "1 uppercase")}
        {renderValidationItem(validations.number, "1 number")}
        {renderValidationItem(validations.specialChar, "1 special char")}
      </div>
      <button
        type="submit"
        disabled={!isPasswordValid || !email || !fullName || !passwordsMatch}
        className="w-full bg-cyan-600 hover:bg-cyan-500 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center"
      >
        Create Account
      </button>
      <p className="text-center text-sm text-gray-400 mt-6">
        Already have an account?{' '}
        <button type="button" onClick={() => { setAuthMode('login'); resetForm(); }} className="font-semibold text-cyan-400 hover:underline">
          Sign In
        </button>
      </p>
    </form>
  );

  const renderMfaStep = () => (
    <form onSubmit={handleMfaSubmit}>
       <h2 className="text-xl font-semibold mb-2">MFA Verification</h2>
       <p className="text-gray-400 mb-6">Enter the 6-digit code from your authenticator app.</p>
       <div className="mb-6">
         <input
            type="text"
            value={mfaCode}
            onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, ''))}
            maxLength={6}
            className="w-full bg-gray-900 border border-gray-600 rounded-md px-4 py-3 text-center text-2xl tracking-[0.5em] focus:outline-none focus:ring-2 focus:ring-cyan-400"
            required
         />
       </div>
       <button
        type="submit"
        disabled={mfaCode.length !== 6}
        className="w-full bg-cyan-600 hover:bg-cyan-500 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center"
      >
        Verify Code
      </button>
    </form>
  );

  const renderLoadingStep = (message: string) => (
     <div className="flex flex-col items-center justify-center h-full min-h-[300px]">
        <SpinnerIcon className="w-16 h-16 text-cyan-400" />
        <p className="text-cyan-300 mt-4 font-mono">{message}</p>
     </div>
  );

  const renderStep = () => {
    if (step === 'loading' && authMode === 'signup') return renderLoadingStep('Registering...');
    if (step === 'loading') return renderLoadingStep('Authenticating...');
    if (step === 'mfa') return renderMfaStep();
    if (step === 'finalizing') return renderLoadingStep('Verifying Code...');
    
    return authMode === 'login' ? renderLoginStep() : renderSignupStep();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white p-4">
      <div className="w-full max-w-md text-center">
        <div className="w-24 h-24 mx-auto mb-4 text-cyan-400">
            <IgweNaBabaLogo />
        </div>
        <h1 className="text-3xl font-bold mb-1">Igwe-Na-Baba</h1>
        <p className="text-gray-400 mb-8">Secure Analyst Portal</p>
        
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-8">
            {renderStep()}
        </div>
        <p className="text-xs text-gray-600 mt-4">
          This is a simulated access portal for authorized personnel only.
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
