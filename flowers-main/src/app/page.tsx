"use client";

import { useState } from "react";
import Name from "../components/auth/Name";

export default function HomePage() {
  const [data, setData] = useState<any[]>([]);

  const handleAdd = () => {
    setData((prev) => [...prev, { value: Math.random() }]);
  };

  return (
    //<div className="w-[768px] h-[1024px] flex items-center justify-center bg-custom mx-auto"><Navigation />

    <main className="pb-16 ">
      <div className="grid gap-8 mx-auto md:grid-cols-2">
        <Name />
      </div>
    </main>
  );
}
