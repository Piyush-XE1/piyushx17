import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import type { SiteContent } from "@/lib/content-types";
import {
  lockEditing,
  saveSiteContent,
  unlockEditing,
  uploadSiteImage,
} from "@/lib/content.functions";

type Path = (string | number)[];

type EditorContextValue = {
  content: SiteContent;
  unlocked: boolean;
  editing: boolean;
  dirty: boolean;
  saving: boolean;
  setEditing: (value: boolean) => void;
  update: (path: Path, value: unknown) => void;
  save: () => Promise<void>;
  unlock: (password: string) => Promise<boolean>;
  lock: () => Promise<void>;
  upload: (file: File) => Promise<string | null>;
};

const EditorContext = createContext<EditorContextValue | null>(null);

function setIn<T>(target: T, path: Path, value: unknown): T {
  if (path.length === 0) return value as T;
  const [key, ...rest] = path;
  if (Array.isArray(target)) {
    const copy = [...target] as unknown[];
    copy[key as number] = setIn(copy[key as number], rest, value);
    return copy as unknown as T;
  }
  const copy = { ...(target as Record<string, unknown>) };
  copy[key as string] = setIn(copy[key as string], rest, value);
  return copy as T;
}

export function EditorProvider({
  initialContent,
  initialUnlocked,
  children,
}: {
  initialContent: SiteContent;
  initialUnlocked: boolean;
  children: ReactNode;
}) {
  const [content, setContent] = useState<SiteContent>(initialContent);
  const [unlocked, setUnlocked] = useState(initialUnlocked);
  const [editing, setEditing] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);

  const doSave = useServerFn(saveSiteContent);
  const doUnlock = useServerFn(unlockEditing);
  const doLock = useServerFn(lockEditing);
  const doUpload = useServerFn(uploadSiteImage);

  const update = useCallback((path: Path, value: unknown) => {
    setContent((prev) => setIn(prev, path, value));
    setDirty(true);
  }, []);

  const save = useCallback(async () => {
    setSaving(true);
    try {
      await doSave({ data: { content } });
      setDirty(false);
      toast.success("Saved — everyone sees this now");
    } catch {
      toast.error("Could not save. Try unlocking edit mode again.");
    } finally {
      setSaving(false);
    }
  }, [content, doSave]);

  const unlock = useCallback(
    async (password: string) => {
      const result = await doUnlock({ data: { password } });
      if (result.ok) {
        setUnlocked(true);
        setEditing(true);
      }
      return result.ok;
    },
    [doUnlock],
  );

  const lock = useCallback(async () => {
    await doLock();
    setUnlocked(false);
    setEditing(false);
  }, [doLock]);

  const upload = useCallback(
    async (file: File) => {
      try {
        const buffer = await file.arrayBuffer();
        let binary = "";
        const bytes = new Uint8Array(buffer);
        for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
        const base64 = btoa(binary);
        const { url } = await doUpload({
          data: { base64, contentType: file.type || "image/jpeg", fileName: file.name },
        });
        return url;
      } catch {
        toast.error("Image upload failed");
        return null;
      }
    },
    [doUpload],
  );

  const value = useMemo(
    () => ({
      content,
      unlocked,
      editing: unlocked && editing,
      dirty,
      saving,
      setEditing,
      update,
      save,
      unlock,
      lock,
      upload,
    }),
    [content, unlocked, editing, dirty, saving, update, save, unlock, lock, upload],
  );

  return <EditorContext.Provider value={value}>{children}</EditorContext.Provider>;
}

export function useEditor() {
  const ctx = useContext(EditorContext);
  if (!ctx) throw new Error("useEditor must be used inside EditorProvider");
  return ctx;
}
