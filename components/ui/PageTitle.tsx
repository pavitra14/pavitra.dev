import { ReactNode } from 'react';

export default function PageTitle({ children }: { children: ReactNode }) {
  return (
    <h1 className="font-display text-4xl leading-[1.1] font-medium tracking-tight text-balance sm:text-5xl md:text-6xl">
      {children}
    </h1>
  );
}
