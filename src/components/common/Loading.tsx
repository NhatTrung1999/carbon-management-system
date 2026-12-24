import { useEffect, useState } from 'react';
import LoadingScene from './LoadingScene';

/** Full-screen loading animation. */
const Loading = () => (
  <div
    role="status"
    aria-label="Loading"
    className="fixed inset-0 z-[1000] min-h-[480px] overflow-hidden bg-[#081f1d]"
  >
    <LoadingScene />
  </div>
);

/** Shows <Loading /> on top of a page for `duration` ms; the page loads its data underneath. */
export const LoadingIntro = ({ duration }: { duration: number }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const id = setTimeout(() => setVisible(false), duration);
    return () => clearTimeout(id);
  }, [duration]);

  return visible ? <Loading /> : null;
};

export default Loading;
