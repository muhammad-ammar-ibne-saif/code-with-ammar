import Link from "next/link";

export default function NotFound() {
  return (
    <div className="velvet">
      <div className="wrap top grid min-h-[60svh] content-center justify-items-start gap-6">
        <h1>This page does not exist</h1>
        <p>The link may be old. The work page is a good place to start again.</p>
        <Link className="button" href="/work">
          See the work
        </Link>
      </div>
    </div>
  );
}
