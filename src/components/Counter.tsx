import React from "react";
import {
  ChevronUp,
  ChevronsUp,
  ChevronDown,
  ChevronsDown,
  RotateCcw,
  Hash,
} from "react-feather";

export default function Counter() {
  const [count, setCount] = React.useState(0);

  return (
    <div className="flex flex-col justify-end items-center  h-40 w-80 bg-slate-600 rounded-3xl border-2 border-slate-400">
      <p className="mb-6">
        <span className="text-lg text-slate-100">Current value:</span>{" "}
        <span className="text-5xl text-blue-500">{count}</span>
      </p>
      <div className="flex gap-2 items-center m-2">
        <button
          className="flex items-center justify-center h-10 w-10 bg-slate-800 border-2 bg-slate-400 rounded-lg"
          onClick={() => {
            setCount(count + 1);
          }}
        >
          <ChevronUp />
        </button>
        <button
          className="flex items-center justify-center h-10 w-10 bg-slate-800 border-2 bg-slate-400 rounded-lg"
          onClick={() => {
            setCount(count + 10);
          }}
        >
          <ChevronsUp />
        </button>
        <button
          className="flex items-center justify-center h-10 w-10 bg-slate-800 border-2 bg-slate-400 rounded-lg"
          onClick={() => {
            setCount(0);
          }}
        >
          <RotateCcw />
        </button>
        <button
          className="flex items-center justify-center h-10 w-10 bg-slate-800 border-2 bg-slate-400 rounded-lg"
          onClick={() => {
            setCount(Math.ceil(Math.random() * 100));
          }}
        >
          <Hash />
        </button>
        <button
          className="flex items-center justify-center h-10 w-10 bg-slate-800 border-2 bg-slate-400 rounded-lg"
          onClick={() => {
            setCount(count - 10);
          }}
        >
          <ChevronsDown />
        </button>
        <button
          className="flex items-center justify-center h-10 w-10 bg-slate-800 border-2 bg-slate-400 rounded-lg"
          onClick={() => {
            setCount(count - 1);
          }}
        >
          <ChevronDown />
        </button>
      </div>
    </div>
  );
}
