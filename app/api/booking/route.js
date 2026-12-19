import { appendFile, mkdir } from "node:fs/promises";
export async function POST(request) {
  const data = await request.formData().catch(() => null);
  const fields = [
    "RequestType",
    "Name",
    "Email",
    "Phone",
    "Treatment",
    "Preferred Day",
    "Preferred Time",
    "Message",
  ];
  const entry = Object.fromEntries(
    fields.map((k) => [k, String(data?.get(k) || "").trim()]),
  );
  if (
    !entry.Name ||
    (entry.Email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.Email)) ||
    entry.Phone.replace(/\D/g, "").length < 7 ||
    !/^\+?[0-9 ().-]{7,30}$/.test(entry.Phone) ||
    Object.values(entry).some((v) => v.length > 5000)
  )
    return Response.json({ ok: false }, { status: 400 });
  await mkdir("data", { recursive: true });
  await appendFile(
    "data/requests.jsonl",
    JSON.stringify({ ...entry, created: new Date() }) + "\n",
    { mode: 0o600 },
  );
  return Response.json({ ok: true }, { status: 201 });
}
