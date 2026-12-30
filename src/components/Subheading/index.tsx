import type { ReactNode } from 'react';

export const Subheading = ({ children }: { children: ReactNode }) => (
    <h3 className="mb-1 font-heading text-sm font-medium uppercase not-first:mt-5">{children}</h3>
);
