import {
  BookOpen,
  Brain,
  ChartNoAxesCombined,
  Home,
  Layers,
  Settings,
} from "lucide-react";
import Link from "next/link";

const navItems = [
  { href: "/", label: "Trang chủ", icon: Home },
  { href: "/topics", label: "Chủ đề", icon: Layers },
  { href: "/flashcards", label: "Thẻ học", icon: BookOpen },
  { href: "/quiz", label: "Kiểm tra", icon: Brain },
  { href: "/dashboard", label: "Tiến độ", icon: ChartNoAxesCombined },
  { href: "/manage", label: "Quản lí", icon: Settings },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b-2 border-dashed border-[color:var(--color-ink)] bg-[color:var(--color-paper)]/95 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-4 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="group flex w-fit items-center gap-3">
          <span className="rough-icon bg-[color:var(--color-red)] text-white">
            <BookOpen size={26} strokeWidth={3} />
          </span>
          <span className="font-heading text-3xl font-bold leading-none underline-wavy">
            Từ Vựng Mỗi Ngày
          </span>
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          {navItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                style={{ transform: `rotate(${index % 2 === 0 ? -1 : 1}deg)` }}
              >
                <Icon size={17} strokeWidth={2.7} />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
