import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { NewsCard } from "@/components/NewsCard";
import { newsData } from "@/lib/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "جستجوگر — پلتفرم جستجو و اخبار فارسی" },
      { name: "description", content: "جستجوی هوشمند، اخبار روز، خدمات و وبسایت‌های کاربردی" },
      { property: "og:title", content: "جستجوگر — پلتفرم جستجو و اخبار فارسی" },
      { property: "og:description", content: "جستجوی هوشمند، اخبار روز، خدمات و وبسایت‌های کاربردی" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate({ to: "/search", search: { q: query.trim() } });
    }
  };

  const latestNews = newsData.slice(0, 4);

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col">
      {/* Hero / Search */}
      <section className="flex flex-1 flex-col items-center justify-center px-4 py-16">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-4xl font-bold text-primary md:text-5xl"
        >
          جستجوگر
        </motion.h1>
        <motion.form
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSearch}
          className="flex w-full max-w-xl gap-2"
        >
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو کنید..."
            className="h-12 rounded-xl text-base shadow-sm"
          />
          <Button type="submit" size="lg" className="h-12 rounded-xl px-5">
            <Search className="h-5 w-5" />
          </Button>
        </motion.form>
      </section>

      {/* Latest News */}
      <section className="mx-auto w-full max-w-5xl px-4 pb-16">
        <h2 className="mb-6 text-xl font-bold">آخرین اخبار</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {latestNews.map((item, i) => (
            <NewsCard key={item.id} item={item} index={i} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/news">
            <Button variant="outline" size="lg" className="rounded-xl">
              مشاهده همه اخبار
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
