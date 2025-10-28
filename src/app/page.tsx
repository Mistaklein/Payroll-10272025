'use client';
import React from "react";

interface ClockInButtonProps {
  isClockedIn: boolean;
  currentSessionDuration?: string;
  onClockIn: () => void;
  onClockOut: () => void;
  isLoading?: boolean;
  disabled?: boolean;
}

const ClockInButton: React.FC<ClockInButtonProps> = ({
  isClockedIn,
  currentSessionDuration = "00:00:00",
  onClockIn,
  onClockOut,
  isLoading = false,
  disabled = false
}) => {
  const handleClick = () => {
    if (isClockedIn) {
      onClockOut();
    } else {
      onClockIn();
    }
  };

  const getButtonVariant = () => {
    if (isClockedIn) {
      return "bg-red-500 hover:bg-red-600 focus:ring-red-300 border-red-600";
    }
    return "bg-green-500 hover:bg-green-600 focus:ring-green-300 border-green-600";
  };

  const getButtonText = () => {
    if (isLoading) {
      return "Processing...";
    }
    return isClockedIn ? `Clock Out` : `Clock In`;
  };

  return (
    <div className="flex flex-col items-center space-y-6">
      {/* Session Timer Display */}
      {isClockedIn && (
        <div className="text-center bg-blue-50 rounded-xl p-6 border border-blue-200">
          <p className="text-sm font-medium text-blue-600 mb-2">Current Session</p>
          <p className="text-3xl font-mono font-bold text-blue-700 bg-white py-2 px-4 rounded-lg border border-blue-300">
            {currentSessionDuration}
          </p>
        </div>
      )}

      {/* Main Clock Button */}
      <button
        onClick={handleClick}
        disabled={disabled || isLoading}
        className={`
          px-12 py-5 rounded-xl text-white font-bold text-xl
          transition-all duration-200 transform hover:scale-105
          focus:outline-none focus:ring-4 focus:ring-opacity-50
          disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
          min-w-[200px] shadow-lg border-2
          ${getButtonVariant()}
        `}
      >
        {isLoading ? (
          <div className="flex items-center justify-center space-x-3">
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>Processing...</span>
          </div>
        ) : (
          getButtonText()
        )}
      </button>

      {/* Status Indicator */}
      <div className="flex items-center space-x-3 bg-gray-50 rounded-full px-4 py-2 border border-gray-200">
        <div
          className={`w-4 h-4 rounded-full ${
            isClockedIn ? "bg-green-500 animate-pulse" : "bg-gray-400"
          }`}
        />
        <span className="text-sm font-medium text-gray-700">
          {isClockedIn ? "Currently Clocked In" : "Currently Clocked Out"}
        </span>
      </div>
    </div>
  );
};

export default function Page() {
  const [isClockedIn, setIsClockedIn] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [currentSessionDuration, setCurrentSessionDuration] = React.useState(0);

  React.useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isClockedIn) {
      interval = setInterval(() => {
        setCurrentSessionDuration(prev => prev + 1);
      }, 1000);
    } else {
      setCurrentSessionDuration(0);
    }

    return () => clearInterval(interval);
  }, [isClockedIn]);

  const handleClockIn = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsClockedIn(true);
      setIsLoading(false);
    }, 600);
  };

  const handleClockOut = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsClockedIn(false);
      setIsLoading(false);
    }, 600);
  };

  const formatDuration = (duration: number) => {
    const hours = String(Math.floor(duration / 3600)).padStart(2, '0');
    const minutes = String(Math.floor((duration % 3600) / 60)).padStart(2, '0');
    const seconds = String(duration % 60).padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  };

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const currentTime = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full space-y-8">
        {/* Header Section */}
        <div className="text-center space-y-4">
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
            <h1 className="text-4xl font-bold text-gray-800 mb-3">
              Payroll Time Tracker
            </h1>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-4"></div>
            <h2 className="text-xl font-semibold text-gray-600 mb-2">
              ACC 341 - Final Project Part 1
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
              Professional payroll application for employee time tracking and management
            </p>
          </div>
        </div>

        {/* Main Content Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="p-8">
            {/* Date and Time Display */}
            <div className="text-center mb-8">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl p-6 shadow-lg">
                <p className="text-2xl font-bold mb-2">{currentTime}</p>
                <p className="text-lg opacity-90">{currentDate}</p>
              </div>
            </div>

            {/* Clock In/Out Component */}
            <div className="flex justify-center">
              <ClockInButton
                isClockedIn={isClockedIn}
                currentSessionDuration={formatDuration(currentSessionDuration)}
                onClockIn={handleClockIn}
                onClockOut={handleClockOut}
                isLoading={isLoading}
                disabled={false}
              />
            </div>
          </div>

          {/* Footer Stats */}
          <div className="bg-gray-50 border-t border-gray-200 p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                <p className="text-sm font-medium text-gray-500">Today's Hours</p>
                <p className="text-2xl font-bold text-gray-800">
                  {formatDuration(currentSessionDuration).split(':')[0]}h
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                <p className="text-sm font-medium text-gray-500">Status</p>
                <p className={`text-xl font-bold ${isClockedIn ? 'text-green-600' : 'text-gray-600'}`}>
                  {isClockedIn ? 'Active' : 'Ready'}
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                <p className="text-sm font-medium text-gray-500">Session Type</p>
                <p className="text-xl font-bold text-blue-600">Regular</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Info Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Click "Clock In" to start tracking your work hours</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span>Remember to clock out when your shift ends</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Current session timer updates in real-time</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span>All data is securely saved for payroll processing</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}