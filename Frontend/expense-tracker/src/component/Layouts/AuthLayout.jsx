import React from "react";

const AuthLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen">
      {/* Left Side: Form Content */}
      <div className="w-full md:w-[60vw] px-12 pt-8 pb-12 flex flex-col">
        <h2 className="text-lg font-medium text-black mb-6">Expense Tracker</h2>
        <div className="flex-1 flex items-center justify-center">
          {children}
        </div>
      </div>

      {/* Right Side: Empty/Placeholder (can be styled later) */}
      <div className="hidden md:flex md:w-[40vw] bg-slate-50 items-center justify-center p-12">
        {/* Image removed for now */}
      </div>
    </div>
  );
};

export default AuthLayout;
