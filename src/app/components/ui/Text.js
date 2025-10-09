'use client';

import React from 'react';
import clsx from 'clsx';

const variants = {
  h1: 'text-4xl font-bold',
  h2: 'text-5xl text-secondary-text mb-4 ',
  h3: 'text-3xl font-bold leading-tight text-gray-900 md:text-5xl mb-4',
  h4: 'text-xl  text-white font-bold mb-2',
  h5: 'text-lg font-semibold text-gray-800 mb-1',
  h6:'text-lg font-bold mb-2',
  p: 'text-base text-secondary-text leading-7 mb-4 ',
  span: 'mb-4 inline-flex w-fit items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700',
};

export default function Text({ variant = 'p', className, children, ...props }) {
  const Component = variant; 
  return (
    <Component className={clsx(variants[variant], className)} {...props}>
      {children}
    </Component>
  );
}
