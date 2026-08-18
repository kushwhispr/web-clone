"use client";

import { useState } from "react";
import Link from "next/link";

export function CookieNotice() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-40 flex flex-col items-center gap-4 bg-black px-4 py-4 text-[13px] leading-relaxed text-white sm:flex-row sm:justify-between sm:px-8"
    >
      <p>
        <b>COOKIE NOTICE:</b> This site uses cookies and other technologies,
        some of which are provided by third parties, to personalize your
        experience, perform marketing, and collect analytics. Click on
        &quot;Manage Cookies&quot; to learn more or opt out of non-essential
        cookies. By using this site or clicking &quot;Manage Cookies&quot; or
        &quot;OK&quot; you acknowledge and agree to our{" "}
        <Link href="#" className="underline">
          Privacy Policy
        </Link>{" "}
        and{" "}
        <Link href="#" className="underline">
          Terms &amp; Conditions
        </Link>
        .
      </p>
      <div className="flex shrink-0 items-center gap-3">
        <button
          onClick={() => setVisible(false)}
          className="cursor-pointer border border-white bg-transparent px-4 py-2 text-[13px] whitespace-nowrap text-white"
        >
          Manage Cookies
        </button>
        <button
          onClick={() => setVisible(false)}
          className="cursor-pointer bg-white px-4 py-2 text-[13px] whitespace-nowrap text-black"
        >
          OK
        </button>
      </div>
    </div>
  );
}
