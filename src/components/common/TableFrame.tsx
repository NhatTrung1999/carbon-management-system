import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Lets a table fill the rest of the glass panel, edge to edge. The shade at the
 * right edge says "there is more"; it stays left of the scrollbar.
 */
const TableFrame = ({ children }: { children: ReactNode }) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scrollbarWidth, setScrollbarWidth] = useState(0);
  const [isAtEnd, setIsAtEnd] = useState(true);

  useEffect(() => {
    // The scrolling box of <Table />, and the table in it, which grows with the data.
    const box = frameRef.current?.querySelector('table')?.parentElement;
    if (!box) return;

    const update = () => {
      setScrollbarWidth(box.offsetWidth - box.clientWidth);
      setIsAtEnd(
        // While the side menu moves (holdTableWidths) there is nothing to scroll to.
        box.style.overflowX === 'hidden' ||
          box.scrollLeft + box.clientWidth > box.scrollWidth - 8,
      );
    };
    const observer = new ResizeObserver(update);
    observer.observe(box);
    observer.observe(box.querySelector('table')!);
    box.addEventListener('scroll', update, { passive: true });

    return () => {
      observer.disconnect();
      box.removeEventListener('scroll', update);
    };
  }, []);

  return (
    <div
      ref={frameRef}
      className="relative flex h-[460px] flex-col overflow-hidden rounded-b-[22px] px-px pb-2 *:min-h-0! *:flex-1 *:rounded-none! *:border-0! menu:h-auto menu:min-h-0 menu:flex-1"
    >
      {children}
      <span
        style={{ right: scrollbarWidth }}
        className={`pointer-events-none absolute top-0 bottom-2 z-10 w-12 bg-[linear-gradient(90deg,transparent,#123f39),linear-gradient(90deg,transparent,rgba(9,37,34,0.96))] bg-[size:100%_45px,100%_100%] bg-[position:0_0,0_45px] bg-no-repeat transition-opacity duration-200 motion-reduce:transition-none 2xl:w-[72px] ${isAtEnd ? 'opacity-0' : ''}`}
      />
    </div>
  );
};

export default TableFrame;
