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
      return "bg-red-500 hover:bg-red-600 focus:ring-red-300";
    }
    return "bg-green-500 hover:bg-green-600 focus:ring-green-300";
  };

  const getButtonText = () => {
    if (isLoading) {
      return "Processing...";
    }
    return isClockedIn ? `Clock Out` : `Clock In`;
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      {/* Session Timer Display */}
      {isClockedIn && (
        <div className="text-center">
          <p className="text-sm text-gray-600">Current Session</p>
          <p className="text-2xl font-mono font-bold text-blue-600">
            {currentSessionDuration}
          </p>
        </div>
      )}

      {/* Main Clock Button */}
      <button
        onClick={handleClick}
        disabled={disabled || isLoading}
        className={`
          px-8 py-4 rounded-lg text-white font-semibold text-lg
          transition-all duration-200 transform hover:scale-105
          focus:outline-none focus:ring-4 focus:ring-opacity-50
          disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
          min-w-[160px] shadow-lg
          ${getButtonVariant()}
        `}
      >
        {isLoading ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>Processing...</span>
          </div>
        ) : (
          getButtonText()
        )}
      </button>

      {/* Status Indicator */}
      <div className="flex items-center space-x-2">
        <div
          className={`w-3 h-3 rounded-full ${
            isClockedIn ? "bg-green-500" : "bg-gray-400"
          }`}
        />
        <span className="text-sm text-gray-600">
          {isClockedIn ? "Clocked In" : "Clocked Out"}
        </span>
      </div>
    </div>
  );
};

export default function Page() {
  const [isClockedIn, setIsClockedIn] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [currentSessionDuration, setCurrentSessionDuration] = React.useState(0); // Store duration in seconds

  React.useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isClockedIn) {
      interval = setInterval(() => {
        setCurrentSessionDuration(prev => prev + 1); // Increment duration every second
      }, 1000);
    } else {
      setCurrentSessionDuration(0); // Reset duration when clocked out
    }

    return () => clearInterval(interval); // Cleanup on unmount or when clocked out
  }, [isClockedIn]);

  const handleClockIn = () => {
    setIsLoading(true);
    // simulate API call / processing
    setTimeout(() => {
      setIsClockedIn(true);
      setIsLoading(false);
    }, 600);
  };

  const handleClockOut = () => {
    setIsLoading(true);
    // simulate API call / processing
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

  return (
    <>
      <h1>Payroll</h1>
      <h2>Part 1 of Final</h2>
      <p>Payroll App for Acc 341</p>

      <ClockInButton
        isClockedIn={isClockedIn}
        currentSessionDuration={formatDuration(currentSessionDuration)} // Format duration for display
        onClockIn={handleClockIn}
        onClockOut={handleClockOut}
        isLoading={isLoading}
        disabled={false}
      />
    </>
  );
}