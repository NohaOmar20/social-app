import { Newspaper, Sparkles, Earth, Bookmark } from "lucide-react";

interface FeedSidebarProps {
  active: "following" | "me" | "all" | "saved";
  onChange: (filter: "following" | "me" | "all" | "saved") => void;
}

export default function FeedSidebar({ active, onChange }: FeedSidebarProps) {
  const handleChange = (filter: "following" | "me" | "all" | "saved") => {
    onChange(filter);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="space-y-2">
        <button
          onClick={() => handleChange("following")}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-bold transition ${
            active === "following"
              ? "bg-[#e7f3ff] text-[#1877f2]"
              : "text-slate-700 hover:bg-slate-100"
          }`}
        >
          <Newspaper className="h-4 w-4" />
          <span>Feed</span>
        </button>

        <button
          onClick={() => handleChange("me")}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-bold transition ${
            active === "me"
              ? "bg-[#e7f3ff] text-[#1877f2]"
              : "text-slate-700 hover:bg-slate-100"
          }`}
        >
          <Sparkles className="h-4 w-4" />
          <span>My Posts</span>
        </button>

        <button
          onClick={() => handleChange("all")}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-bold transition ${
            active === "all"
              ? "bg-[#e7f3ff] text-[#1877f2]"
              : "text-slate-700 hover:bg-slate-100"
          }`}
        >
          <Earth className="h-4 w-4" />
          <span>Community</span>
        </button>

        <button
          onClick={() => handleChange("saved")}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-bold transition ${
            active === "saved"
              ? "bg-[#e7f3ff] text-[#1877f2]"
              : "text-slate-700 hover:bg-slate-100"
          }`}
        >
          <Bookmark className="h-4 w-4" />
          <span>Saved</span>
        </button>
      </div>
    </div>
  );
}


