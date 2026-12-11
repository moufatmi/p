import React, { useState } from 'react';

type AdminGateProps = {
  children: React.ReactNode;
};

const AdminGate: React.FC<AdminGateProps> = ({ children }) => {
  const [unlocked, setUnlocked] = useState(false);

  if (unlocked) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white">
      <h1
        className="cursor-default select-none text-8xl font-bold text-gray-200"
        onDoubleClick={() => setUnlocked(true)}
        title="Nothing to see here..."
      >
        404
      </h1>
      <p className="mt-4 font-mono text-gray-500">Page not found</p>
    </div>
  );
};

export default AdminGate;
