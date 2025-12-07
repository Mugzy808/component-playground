import React from "react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

type BannerMerge = {
  type: "first" | "second";
  title: string;
  children: React.ReactNode;
};

const typeStyles: Record<NonNullable<BannerMerge["type"]>, string> = {
  first: "bg-indigo-800",
  second: "bg-amber-800",
};

export default function ({ title, type, children }: BannerMerge) {
  const classes = twMerge(
    clsx(
      "relative flex items-center gap-x-6",
      "px-6 py-2.5 sm:px-3.5 sm:before:flex-1",
      typeStyles[type]
    )
  );

  return (
    <div className={classes}>
      <p className="text-sm/6 text-white">
        <a href="#">
          <strong className="font-semibold">{title}</strong>
          <svg
            viewBox="0 0 2 2"
            aria-hidden="true"
            className="mx-2 inline size-0.5 fill-current"
          >
            <circle r={1} cx={1} cy={1} />
          </svg>
          {children}
        </a>
      </p>
      <div className="flex flex-1 justify-end">
        <button type="button" className="-m-3 p-3 focus-visible: none">
          X
        </button>
      </div>
    </div>
  );
}
