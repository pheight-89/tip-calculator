import { useState } from "react";

export const CustomTip = (props) => {
  const { customValue, change } = props;

  const handleChange = (event) => {
    const inputValue = event.target.value;
    setCustom(Number(inputValue));
  };
  return (
    <input
      type="text"
      value={customValue}
      onChange={change}
      placeholder="Custom"
      className="bg-neutral-50 px-4 py-2 rounded-md w-[8rem] focus:outline-solid outline-primary-green-400 font-bold text-2xl text-center text-primary-green-900"
    />
  );
};
