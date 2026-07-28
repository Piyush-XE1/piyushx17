import { useRef, type ElementType } from "react";
import { ImagePlus, Plus, Trash2 } from "lucide-react";
import { useEditor } from "./EditorContext";
import { cn } from "@/lib/utils";

type Path = (string | number)[];

export function EditableText({
  path,
  value,
  as: Tag = "span",
  className,
  multiline = false,
}: {
  path: Path;
  value: string;
  as?: ElementType;
  className?: string;
  multiline?: boolean;
}) {
  const { editing, update } = useEditor();

  if (!editing) {
    const Cmp = Tag as ElementType<{ className?: string; children?: React.ReactNode }>;
    return <Cmp className={className}>{value}</Cmp>;
  }


  const shared =
    "w-full bg-primary/5 outline-none ring-1 ring-primary/30 focus:ring-primary/70 rounded-sm px-2 py-1 transition";

  if (multiline) {
    return (
      <textarea
        value={value}
        rows={Math.max(2, Math.ceil(value.length / 70))}
        onChange={(e) => update(path, e.target.value)}
        className={cn(className, shared, "resize-y")}
      />
    );
  }

  return (
    <input
      value={value}
      onChange={(e) => update(path, e.target.value)}
      className={cn(className, shared)}
    />
  );
}

export function EditableImage({
  path,
  value,
  alt,
  className,
  fallback,
}: {
  path: Path;
  value: string;
  alt: string;
  className?: string;
  fallback?: React.ReactNode;
}) {
  const { editing, update, upload } = useEditor();
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className={cn("relative overflow-hidden", className)}>
      {value ? (
        <img src={value} alt={alt} loading="lazy" className="h-full w-full object-cover" />
      ) : (
        (fallback ?? (
          <div className="flex h-full w-full items-center justify-center bg-muted/40 text-xs tracking-[0.3em] text-muted-foreground uppercase">
            No image
          </div>
        ))
      )}

      {editing && (
        <>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="absolute inset-0 flex items-center justify-center gap-2 bg-background/70 text-sm text-primary opacity-0 transition hover:opacity-100"
          >
            <ImagePlus className="h-4 w-4" /> Replace image
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              const url = await upload(file);
              if (url) update(path, url);
              e.target.value = "";
            }}
          />
        </>
      )}
    </div>
  );
}

export function ItemControls({
  onRemove,
  className,
}: {
  onRemove: () => void;
  className?: string;
}) {
  const { editing } = useEditor();
  if (!editing) return null;
  return (
    <button
      type="button"
      onClick={onRemove}
      aria-label="Remove item"
      className={cn(
        "absolute top-3 right-3 z-10 rounded-full border border-destructive/40 bg-background/80 p-2 text-destructive transition hover:bg-destructive/15",
        className,
      )}
    >
      <Trash2 className="h-4 w-4" />
    </button>
  );
}

export function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  const { editing } = useEditor();
  if (!editing) return null;
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-sm border border-dashed border-primary/45 px-4 py-3 text-sm text-primary transition hover:bg-primary/10"
    >
      <Plus className="h-4 w-4" /> {label}
    </button>
  );
}
