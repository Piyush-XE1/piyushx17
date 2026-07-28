import { useState } from "react";
import { Lock, LockOpen, Pencil, Save, X } from "lucide-react";
import { useEditor } from "./EditorContext";

export function EditorBar() {
  const { unlocked, editing, dirty, saving, setEditing, save, unlock, lock } = useEditor();
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  if (!unlocked) {
    return (
      <div className="fixed right-4 bottom-4 z-50">
        {open ? (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const ok = await unlock(password);
              if (ok) {
                setOpen(false);
                setPassword("");
                setError(false);
              } else {
                setError(true);
              }
            }}
            className="glass-panel flex items-center gap-2 rounded-sm p-2"
          >
            <input
              autoFocus
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Edit password"
              className="w-44 bg-transparent px-2 py-1 text-sm outline-none placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              className="rounded-sm bg-primary px-3 py-1.5 text-xs font-medium tracking-wide text-primary-foreground uppercase"
            >
              Unlock
            </button>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close">
              <X className="h-4 w-4 text-muted-foreground" />
            </button>
            {error && <span className="pr-1 text-xs text-destructive">Wrong</span>}
          </form>
        ) : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Owner edit access"
            className="rounded-full border border-primary/25 bg-background/60 p-2.5 text-primary/45 backdrop-blur transition hover:text-primary"
          >
            <Lock className="h-4 w-4" />
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="glass-panel fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-sm px-3 py-2">
      <span className="hidden text-xs tracking-[0.25em] text-muted-foreground uppercase sm:inline">
        {editing ? "Editing" : "Owner"}
      </span>
      <button
        type="button"
        onClick={() => setEditing(!editing)}
        className="inline-flex items-center gap-2 rounded-sm border border-primary/35 px-3 py-1.5 text-xs tracking-wide text-primary uppercase transition hover:bg-primary/10"
      >
        <Pencil className="h-3.5 w-3.5" />
        {editing ? "Preview" : "Edit"}
      </button>
      <button
        type="button"
        disabled={!dirty || saving}
        onClick={() => void save()}
        className="inline-flex items-center gap-2 rounded-sm bg-primary px-3 py-1.5 text-xs font-medium tracking-wide text-primary-foreground uppercase transition disabled:opacity-40"
      >
        <Save className="h-3.5 w-3.5" />
        {saving ? "Saving" : dirty ? "Publish" : "Saved"}
      </button>
      <button
        type="button"
        onClick={() => void lock()}
        aria-label="Lock editing"
        className="rounded-sm p-1.5 text-muted-foreground transition hover:text-foreground"
      >
        <LockOpen className="h-4 w-4" />
      </button>
    </div>
  );
}
