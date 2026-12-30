/** Finds the pictures in src/assets/photos and matches them by file name. */
const files = import.meta.glob<string>("../assets/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
  eager: true,
  query: "?url",
  import: "default",
});

const byId = new Map(
  Object.entries(files).map(([path, url]) => [path.split("/").pop()!.replace(/\.[^.]+$/, "").toLowerCase(), url]),
);

export const photoUrl = (id: string) => byId.get(id.toLowerCase());

/** Used only while running `npm run dev`: shrinks a picture and saves it into the project. */
export async function savePhoto(id: string, file: File) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", 0.84));
  if (!blob) throw new Error("Could not read that picture");
  const res = await fetch(`/__photo?slot=${encodeURIComponent(id)}`, { method: "POST", body: blob });
  if (!res.ok) throw new Error("Could not save that picture");
}
