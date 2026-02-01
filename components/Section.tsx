
import React, { ReactNode } from 'react';

interface SectionProps {
  id: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

const Section: React.FC<SectionProps> = ({ id, title, subtitle, children, className = "" }) => {
  return (
    <section id={id} className={`py-20 px-6 max-w-7xl mx-auto ${className}`}>
      {title && (
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-zinc-400 text-lg max-w-2xl">
              {subtitle}
            </p>
          )}
          <div className="h-1 w-20 bg-indigo-500 mt-6 rounded-full"></div>
        </div>
      )}
      {children}
    </section>
  );
};

export default Section;
