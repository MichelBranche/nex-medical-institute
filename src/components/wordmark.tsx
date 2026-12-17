import Link from "next/link";

export function Wordmark({ size = "header" }: { size?: "header" | "footer" }) {
  return (
    <Link href="/" className={`wordmark wordmark-${size}`}>
      <span className="wordmark-name">NEX</span>
      <span className="wordmark-sub">
        <span>Medical</span>
        <span>Institute</span>
      </span>
    </Link>
  );
}
