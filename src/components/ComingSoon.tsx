import { Link } from "@tanstack/react-router";
import { Construction } from "lucide-react";

export function ComingSoon({
  name,
  body = "This section is in development.",
  button = "Back to home",
}: {
  name: string;
  body?: string;
  button?: string;
}) {
  return (
    <div className="flex flex-col items-center py-[200px] text-center">
      <div className="flex h-16 w-16 items-center justify-center border border-gunmetal">
        <Construction size={32} strokeWidth={1.5} aria-hidden="true" className="text-ash" />
      </div>
      <h2 className="text-h2 pr-heading mt-8 text-pure-white">{name}</h2>
      <p className="text-body mt-3 text-silver">{body}</p>
      <Link to="/" className="pr-btn pr-btn-secondary mt-8">
        {button}
      </Link>
    </div>
  );
}
