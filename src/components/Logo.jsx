import darkLogo from '../assets/logo-on-dark.svg';
import lightLogo from '../assets/logo-on-light.svg';

export default function Logo({ loading }) {
  const size = { width: 1514, height: 254, loading };
  return (
    <>
      <img {...size} src={darkLogo} alt="FORGE24" className="logo-on-dark h-auto w-full" />
      <img {...size} src={lightLogo} alt="" className="logo-on-light h-auto w-full" />
    </>
  );
}
