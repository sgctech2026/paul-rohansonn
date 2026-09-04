import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";

export function ComingSoon({ name }: { name: string }) {
  return (
    <div className="flex flex-col items-center py-[200px] text-center">
      <div className="flex h-16 w-16 items-center justify-center border border-gunmetal">
        <X size={24} className="text-ash" />
      </div>
      <h2 className="text-h2 mt-8 text-pure-white">{name}</h2>
      <p className="text-body mt-3 text-silver">This section is in development.</p>
      <Link to="/" className="pr-btn pr-btn-secondary mt-8">
        Back to home
      </Link>
    </div>
  );
}
