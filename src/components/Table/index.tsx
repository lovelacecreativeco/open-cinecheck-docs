import React, {useEffect, useRef, useState} from 'react';

/** A table wider than the page scrolls sideways on its own; then the keyboard can reach it too. */
export default function Table(props: React.ComponentProps<'table'>) {
  const box = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const see = () => box.current && setWide(box.current.scrollWidth > box.current.clientWidth);
    see();
    const watch = new ResizeObserver(see);
    if (box.current) watch.observe(box.current);
    return () => watch.disconnect();
  }, []);
  return <div ref={box} className="tablebox" {...(wide ? {tabIndex: 0, role: 'region', 'aria-label': 'Table, scrolls sideways'} : {})}><table {...props} /></div>;
}
