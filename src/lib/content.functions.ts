import { createServerFn } from "@tanstack/react-start";
import type { SiteContent } from "./content-types";

export const getSiteState = createServerFn({ method: "GET" }).handler(async () => {
  const { readContent } = await import("./content.server");
  const { isUnlocked } = await import("./gate.server");
  const [content, unlocked] = await Promise.all([readContent(), isUnlocked()]);
  return { content, unlocked };
});

export const unlockEditing = createServerFn({ method: "POST" })
  .inputValidator((data: { password: string }) => data)
  .handler(async ({ data }) => {
    const { passwordMatches, getGateSession } = await import("./gate.server");
    if (!data.password || !passwordMatches(data.password)) {
      return { ok: false as const };
    }
    const session = await getGateSession();
    await session.update({ unlocked: true });
    return { ok: true as const };
  });

export const lockEditing = createServerFn({ method: "POST" }).handler(async () => {
  const { getGateSession } = await import("./gate.server");
  const session = await getGateSession();
  await session.clear();
  return { ok: true as const };
});

export const saveSiteContent = createServerFn({ method: "POST" })
  .inputValidator((data: { content: SiteContent }) => data)
  .handler(async ({ data }) => {
    const { requireUnlocked } = await import("./gate.server");
    const { writeContent } = await import("./content.server");
    await requireUnlocked();
    await writeContent(data.content);
    return { ok: true as const };
  });

export const uploadSiteImage = createServerFn({ method: "POST" })
  .inputValidator((data: { base64: string; contentType: string; fileName: string }) => data)
  .handler(async ({ data }) => {
    const { requireUnlocked } = await import("./gate.server");
    const { uploadImage } = await import("./content.server");
    await requireUnlocked();
    const url = await uploadImage(data.base64, data.contentType, data.fileName);
    return { url };
  });
