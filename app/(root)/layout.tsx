import Navbar from "@/components/Navbar";
import SideMenu from "@/components/SideMenu";
import Image from "next/image";
import Link from "next/link";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="h-screen flex bg-gray-100 dark:bg-gray-950 text-white">
      <div className="w-[14%] md:w-[8%] lg:w-[16%] xl:w-[14%] bg-gray-200 dark:bg-gray-800 p-4 border-r border-gray-900 dark:border-gray-400">
        <Link
          href="/dashboard"
          className="flex items-center justify-center lg:justify-start gap-2"
        >
          <Image
            src="/logo.png"
            alt="Logo"
            width={32}
            height={32}
            className="invert"
          />
          <span className="hidden lg:block font-bold text-black dark:text-white">
            Point of Care Pharmacy
          </span>
        </Link>

        <SideMenu />
      </div>
      <div className="w-[86%]">
        <Navbar />

        <div className="mt-16 p-4 text-black dark:text-white">{children}</div>
      </div>
    </div>
  );
}
