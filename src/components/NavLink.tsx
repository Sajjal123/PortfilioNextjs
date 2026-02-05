import Link from "next/link";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
}

export default function NavLink({ href, children }: NavLinkProps) {
  return (
    <Link
      href={href}
      className="bg-white text-black hover:bg-[#2EAFE4] hover:text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all hover:scale-105 active:scale-95"
    >
      {children}
    </Link>
  );
}
