import OpenGraphImage, { alt as ogAlt, size as ogSize, contentType as ogContentType, generateStaticParams as ogParams } from "./opengraph-image";

export const alt = ogAlt;
export const size = ogSize;
export const contentType = ogContentType;
export const generateStaticParams = ogParams;

export default function Image(props: { params: Promise<{ lang: string }> }) {
  return OpenGraphImage(props);
}
