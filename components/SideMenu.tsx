"use client";

import { menuItems } from "@/constants/menu";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const SideMenu = () => {
  const pathname = usePathname();

  return (
    <div className="mt-4 text-sm overflow-y-scroll h-[90vh] no-scrollbar">
      {menuItems.map((item, i) => (
        <div key={i} className="flex flex-col gap-2">
          <span className="hidden lg:block text-black dark:text-gray-400 font-light my-4">
            {item.title}
          </span>

          {item.items.map((subItem, j) => {
            const isActive =
              (pathname.includes(subItem.href.toLowerCase()) &&
                subItem.href.length > 1) ||
              pathname === subItem.href.toLowerCase();

            return (
              <Link
                href={subItem.href}
                key={j}
                className={cn(
                  isActive ? "bg-purple-500" : "",
                  "flex items-center justify-center lg:justify-start gap-4 text-gray-500 md:px-2 rounded-md hover:bg-purple-500 w-full"
                )}
              >
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Image
                        src={subItem.icon}
                        alt={subItem.label}
                        width={20}
                        height={20}
                        className="invert(1) dark:invert cursor-pointer my-4"
                      />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{subItem.label}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>

                <span className="hidden lg:block text-black dark:text-gray-400 font-light my-4">
                  {subItem.label}
                </span>
              </Link>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default SideMenu;
