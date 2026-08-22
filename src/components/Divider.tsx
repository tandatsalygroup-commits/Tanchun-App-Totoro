import React from 'react';

export const Divider: React.FC = () => {
  return (
    <div className="py-8 flex justify-center" role="separator" aria-hidden="true">
      <div className="h-px w-24 bg-white/20" />
    </div>
  );
};
