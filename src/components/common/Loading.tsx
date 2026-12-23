import { useEffect, useRef, useState } from 'react';
import lottie from 'lottie-web/build/player/lottie_light';
import loadingAnimation from '../../assets/animations/loading.json';

/** Full-screen loading animation. */
const Loading = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const animation = lottie.loadAnimation({
      container: ref.current,
      animationData: loadingAnimation,
    });
    return () => animation.destroy();
  }, []);

  return (
    <div
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#081c1b]"
    >
      <div ref={ref} className="w-[400px] max-w-[80vw]" />
    </div>
  );
};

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
