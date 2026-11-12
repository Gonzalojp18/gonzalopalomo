"use client";

export default function ContactButton({
  className = "btn btn-primary",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button className={className} onClick={() => window.dispatchEvent(new Event("contact:open"))}>
      {children}
    </button>
  );
}
