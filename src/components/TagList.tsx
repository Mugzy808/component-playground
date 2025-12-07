import clsx from "clsx";
import { twMerge } from "tailwind-merge";

export type Color = "blue" | "red" | "indigo" | "amber" | "green";

export interface Tag {
  content: string;
  color: Color;
}

export interface TagListProps {
  color: Color;
  children: React.ReactNode;
}

const bgColor: Record<NonNullable<TagListProps["color"]>, string> = {
  blue: "bg-blue-800",
  red: "bg-red-800",
  indigo: "bg-indigo-800",
  amber: "bg-amber-800",
  green: "bg-green-800",
};

export default function TagList({ children, color }: TagListProps) {
  const classes = twMerge(
    clsx("flex items-center px-4 py-2 rounded-full", bgColor[color])
  );

  return <button className={classes}>{children}</button>;
}

//left off here creating the button style
