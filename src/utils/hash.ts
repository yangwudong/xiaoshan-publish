export async function sha256(content: string) {
  // Encode the content string to a UTF-8 ArrayBuffer
  const encoder = new TextEncoder();
  const data = encoder.encode(content);

  // Calculate the SHA-256 hash
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);

  // Convert the ArrayBuffer to a hexadecimal string
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hexHash = hashArray
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  return hexHash;
}
