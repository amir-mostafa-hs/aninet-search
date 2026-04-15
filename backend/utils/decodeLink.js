export default function decodeLink(url) {
  try {
    const params = new URLSearchParams(url.split("?")[1]);
    const dest = params.get("dest");
    return dest ? Buffer.from(dest, "base64").toString("utf-8") : url;
  } catch {
    return url;
  }
}
