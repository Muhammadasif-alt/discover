import { redirect } from "next/navigation";

/** The content editor lives in its sections; start with the homepage hero. */
export default function ContentIndexPage() {
  redirect("/admin/content/hero");
}
