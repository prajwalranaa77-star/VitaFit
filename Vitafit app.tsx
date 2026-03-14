import React, { useState } from 'react';
import SignInScreen from '@/screens/SignInScreen';
import PhoneInputScreen from '@/screens/PhoneInputScreen';
import OTPScreen from '@/screens/OTPScreen';
import HomeScreen from '@/screens/HomeScreen';
import ChallengesScreen from '@/screens/ChallengesScreen';
import CommunityScreen from '@/screens/CommunityScreen';
import RewardsScreen from '@/screens/RewardsScreen';
import ProfileScreen from '@/screens/ProfileScreen';
import BottomNav from '@/components/BottomNav';

type AuthStep = 'signIn' | 'phoneInput' | 'otp';
type AppScreen = 'home' | 'challenges' | 'community' | 'rewards' | 'profile';

const Index = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authStep, setAuthStep] = useState<AuthStep>('signIn');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [activeTab, setActiveTab] = useState<AppScreen>('home');

  // Mock user data
  const userData = {
    userName: 'Alex',
    streak: 12,
    points: 2450,
    level: 8,
    levelTitle: 'Fitness Warrior',
    levelProgress: 65,
  };

  const handleGoogleSignIn = () => {
    // Mock Google sign in - go directly to app
    setIsAuthenticated(true);
  };

  const handleMobileSignIn = () => {
    setAuthStep('phoneInput');
  };

  const handlePhoneSubmit = (phone: string) => {
    setPhoneNumber(phone);
    setAuthStep('otp');
  };

  const handleOTPVerify = (otp: string) => {
    // Mock OTP verification
    console.log('Verifying OTP:', otp);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAuthStep('signIn');
    setActiveTab('home');
  };

  // Auth flow screens
  if (!isAuthenticated) {
    switch (authStep) {
      case 'phoneInput':
        return (
          <div className="app-container">
            <PhoneInputScreen
              onBack={() => setAuthStep('signIn')}
              onSubmit={handlePhoneSubmit}
            />
          </div>
        );
      case 'otp':
        return (
          <div className="app-container">
            <OTPScreen
              phoneNumber={phoneNumber}
              onBack={() => setAuthStep('phoneInput')}
              onVerify={handleOTPVerify}
              onResend={() => console.log('Resend OTP')}
            />
          </div>
        );
      default:
        return (
          <div className="app-container">
            <SignInScreen
              onGoogleSignIn={handleGoogleSignIn}
              onMobileSignIn={handleMobileSignIn}
            />
          </div>
        );
    }
  }

  // Main app screens
  const renderScreen = () => {
    switch (activeTab) {
      case 'challenges':
        return <ChallengesScreen />;
      case 'community':
        return <CommunityScreen />;
      case 'rewards':
        return <RewardsScreen />;
      case 'profile':
        return <ProfileScreen onLogout={handleLogout} />;
      default:
        return <HomeScreen {...userData} />;
    }
  };

  return (
    <div className="app-container">
      {renderScreen()}
      <BottomNav activeTab={activeTab} onTabChange={(tab) => setActiveTab(tab as AppScreen)} />
    </div>
  );
};

export default Index;
