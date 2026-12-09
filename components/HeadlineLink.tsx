export default function HeadlineLink({
  url,
  children,
  className = "",
}: {
  url: string | null;
  children: React.ReactNode;
  className?: string;
}) {
  if (!url) {
    return <span className={className}>{children}</span>;
  }
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className={`hover:text-amber-dark hover:underline decoration-amber/60 underline-offset-2 transition-colors ${className}`}
      title="Open and view the original article"
    >
      {children}
    </a>
  );
}
