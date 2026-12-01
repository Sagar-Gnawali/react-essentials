import React from "react";

export default function Wrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex mx-auto p-20 items-center justify-center">
      {children}
    </div>
  );
}
