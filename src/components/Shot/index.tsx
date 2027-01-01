import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import sizes from '@site/data/shots.json';

type Size = [number, number];
const all = sizes as unknown as Record<string, Size>;

function Picture({file, alt, eager}: {file: string; alt: string; eager?: boolean}) {
  if (!all[file]) throw new Error(`No picture "${file}" (run npm run shots, or fix its name).`);
  const at = useBaseUrl('/img/shots/');
  const one = (f: string, only: string) => {
    const [w, h] = all[f];
    return (
      <a className={`shot ${only}`} href={`${at}${f}.webp`} target="_blank" rel="noreferrer" aria-label={`${alt} (open the picture at full size)`}>
        <img src={`${at}${f}.webp`} width={w} height={h} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      </a>
    );
  };
  const dark = all[`${file}.dark`] ? `${file}.dark` : null;
  return dark ? <>{one(file, 'only-light')}{one(dark, 'only-dark')}</> : one(file, '');
}

/** A picture of the app: the light or dark one, by the reader's theme. `phone` shows the phone one; `both` shows the two side by side. */
export default function Shot({name, alt, phone, both, eager, children}: {name: string; alt: string; phone?: boolean; both?: boolean; eager?: boolean; children?: React.ReactNode}) {
  return (
    <figure className="shotfig">
      {both ? (
        <div className="shotpair"><div><Picture file={name} alt={alt} eager={eager} /></div><div className="shotphone"><Picture file={`${name}.phone`} alt={`${alt}, on a phone`} /></div></div>
      ) : phone ? <div className="shotphone"><Picture file={`${name}.phone`} alt={alt} /></div> : <Picture file={name} alt={alt} eager={eager} />}
      {children ? <figcaption>{children}</figcaption> : null}
    </figure>
  );
}
