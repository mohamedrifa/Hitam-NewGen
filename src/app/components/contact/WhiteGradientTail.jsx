import React from "react";

const WhiteGradientTail = () => {
  return (
    <div className="w-full">
      <div className="h-[100px] w-full bg-gradient-to-b from-transparent to-white" />
      <div className="h-[10px] w-full bg-white" />
    </div>
  );
};

export default WhiteGradientTail;
