import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isDemo } from "@/config/env";
import { site } from "@/config/site";
import { Book } from "@/components/forms/book";

export const metadata: Metadata = {
  title: site.booking.label,
  description: "Five quick questions, and somebody comes to look at your pool.",
};

export default function BookPage() {
  if (site.booking.url) redirect(site.booking.url);
  return <Book isDemo={isDemo} />;
}
