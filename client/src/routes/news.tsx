import { createFileRoute } from "@tanstack/react-router";
import { NewsCard } from "@/components/NewsCard";
import { newsData } from "@/lib/data";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "اخبار — جستجوگر" },
      { name: "description", content: "آخرین اخبار فناوری و علمی" },
      { property: "og:title", content: "اخبار — جستجوگر" },
      { property: "og:description", content: "آخرین اخبار فناوری و علمی" },
    ],
  }),
  component: NewsPage,
});

function NewsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="mb-8 text-2xl font-bold">اخبار</h1>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {newsData.map((item, i) => (
          <NewsCard key={item.id} item={item} index={i} />
        ))}
      </div>
    </div>
  );
}
