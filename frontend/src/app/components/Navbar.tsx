"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/login", label: "Login" },
  { href: "/signup", label: "Signup" },
  { href: "/forget-password", label: "Forget" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact Us" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className="w-full bg-orange-300 text-white px-6 py-4">
      <div className="w-full mx-auto flex justify-between items-cnter">
        <Link href="/" className="text-xl font-bold text-white">
          My Blogs
        </Link>
        <div className="hidden gap-5">
          {navItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`hover:text-red-300 transition ${
                pathname === href ? "text-red-600" : "text-red-500"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        <button className="cursor-pointer" onClick={() => setIsOpen((prev) => !prev)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>
      {isOpen && (
        <div className="mt-2 flex flex-col gap-2 px-4">
          {navItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={handleNavClick}
              className={`hover:text-red-300 transition ${
                pathname === href ? "text-red-600" : "text-red-500"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
