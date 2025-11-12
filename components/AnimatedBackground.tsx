import { FaCog, FaMicrochip, FaBolt, FaIndustry, FaRobot, FaServer } from 'react-icons/fa';

interface AnimatedBackgroundProps {
  variant?: 'blue' | 'black';
}

export default function AnimatedBackground({ variant = 'blue' }: AnimatedBackgroundProps) {
  const backgroundColor = variant === 'blue'
    ? 'linear-gradient(135deg, #001a33 0%, #003d7a 50%, #000000 100%)'
    : 'linear-gradient(135deg, #000000 0%, #0a0a0a 50%, #000000 100%)';

  return (
    <>
      {/* Background Gradient */}
      <div
        className="absolute inset-0"
        style={{ background: backgroundColor }}
      />

      {/* Animated Industrial Icons Background */}
      <div className="absolute inset-0 opacity-20">
        {/* Animated Gears */}
        <FaCog className="absolute text-primary-400 animate-spin-slow" style={{ top: '10%', left: '10%', width: '60px', height: '60px', animationDuration: '20s' }} />
        <FaCog className="absolute text-primary-300 animate-spin-slow" style={{ top: '70%', right: '15%', width: '80px', height: '80px', animationDuration: '25s', animationDirection: 'reverse' }} />
        <FaCog className="absolute text-primary-500 animate-spin-slow" style={{ bottom: '15%', left: '20%', width: '50px', height: '50px', animationDuration: '18s' }} />

        {/* Microchips */}
        <FaMicrochip className="absolute text-blue-400 animate-pulse" style={{ top: '25%', right: '20%', width: '45px', height: '45px', animationDuration: '3s' }} />
        <FaMicrochip className="absolute text-blue-300 animate-pulse" style={{ bottom: '30%', left: '15%', width: '40px', height: '40px', animationDuration: '4s' }} />

        {/* Factory/Industry Icons */}
        <FaIndustry className="absolute text-primary-400 animate-float" style={{ top: '50%', left: '5%', width: '70px', height: '70px' }} />
        <FaIndustry className="absolute text-primary-300 animate-float" style={{ top: '15%', right: '8%', width: '55px', height: '55px', animationDelay: '2s' }} />

        {/* Robot Icons */}
        <FaRobot className="absolute text-blue-500 animate-bounce-slow" style={{ bottom: '20%', right: '10%', width: '65px', height: '65px' }} />

        {/* Bolt/Energy Icons */}
        <FaBolt className="absolute text-yellow-400 animate-pulse" style={{ top: '40%', right: '25%', width: '35px', height: '35px', animationDuration: '2s' }} />
        <FaBolt className="absolute text-yellow-300 animate-pulse" style={{ bottom: '40%', left: '30%', width: '30px', height: '30px', animationDuration: '2.5s' }} />

        {/* Server Icons */}
        <FaServer className="absolute text-primary-400 animate-float" style={{ top: '60%', right: '30%', width: '50px', height: '50px', animationDelay: '1s' }} />
        <FaServer className="absolute text-primary-500 animate-float" style={{ bottom: '50%', left: '25%', width: '45px', height: '45px', animationDelay: '3s' }} />
      </div>
    </>
  );
}
