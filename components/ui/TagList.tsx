import { contentLabel } from "@/content/site";
import type { Locale } from "@/content/types";

export function TagList({ tags, locale = "en" }: { tags: string[]; locale?: Locale }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span className="chip" key={tag}>
          {contentLabel(tag, locale)}
        </span>
      ))}
    </div>
  );
}
