"use client";

import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";

const navItems = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "About Us",
    href: "/about",
  },
  {
    name: "Departments",
    href: "/departments",
  },
  {
    name: "Doctors",
    href: "/doctors",
  },
  {
    name: "Services",
    href: "/services",
  },
  {
    name: "Facilities",
    href: "/facilities",
  },
  {
    name: "Blog",
    href: "/blogs",
  },
  {
    name: "Contact",
    href: "/contact",
  },
];

export default function Header() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const closeMenu = () => {
    setMenu(false);
  };

  return (
    <header
      className={`header ${
        scrolled ? "header-scrolled" : ""
      }`}
    >
      <Link href="/" className="logo">
        <span className="logo-mark">M</span>

        <span>
          MediCare<span>+</span>
        </span>
      </Link>

      <nav className={menu ? "nav nav-open" : "nav"}>
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            onClick={closeMenu}
          >
            {item.name}
          </Link>
        ))}

        <a
          className="emergency-link"
          href="tel:+911234567890"
        >
          <Phone size={14} />
          Emergency
        </a>

        <Link
          href="/appointment"
          className="button button-teal"
          onClick={closeMenu}
        >
          Book Appointment
        </Link>
      </nav>

      <button
        className="mobile-menu"
        onClick={() => setMenu(!menu)}
        aria-label="Toggle navigation"
      >
        {menu ? <X /> : <Menu />}
      </button>
    </header>
  );
}