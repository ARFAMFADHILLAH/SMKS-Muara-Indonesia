"use client";

import { usePathname } from "next/navigation";
import BottomNav from "@/components/BottomNav";

export default function DenahLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isDenah3D = pathname === "/denah-3d";

  return (
    <div className="h-screen w-full overflow-hidden">
      {children}
      {!isDenah3D && <BottomNav />}
    </div>
  );
}