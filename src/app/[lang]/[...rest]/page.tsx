import { notFound } from "next/navigation";

export const dynamicParams = true;

/** Unknown addresses below /de and /en show the site's own 404 page. */
export default function UnknownPage() {
  notFound();
}
