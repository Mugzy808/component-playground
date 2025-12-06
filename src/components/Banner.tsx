type BannerProps = {
  type: "info" | "warning" | "error" | "success";
  title: string;
  children: React.ReactNode;
};

export default function Banner({ type, title, children }: BannerProps) {
  return (
    <aside className="h-min-20 bg-amber-700">
      <h3 className="color-red-500">{title}</h3>
      <p>{children}</p>
    </aside>
  );
}
