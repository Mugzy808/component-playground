type BannerProps = {
  type: "notice" | "red" | "blue" | "green";
  title: string;
  children: React.ReactNode;
};

const typeStyles: Record<NonNullable<BannerProps["type"]>, string> = {
  notice: "bg-gray-800",
  red: "bg-red-800",
  blue: "bg-blue-700",
  green: "bg-green-800",
};

export default function BannerMerge({ type, title, children }: BannerProps) {
  return (
    <div
      className={`relative flex items-center gap-x-6 px-6 py-2.5  sm:px-3.5 sm:before:flex-1 ${typeStyles[type]}`}
    >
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
