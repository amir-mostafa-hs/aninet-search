import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { websitesData } from "@/lib/data";

export const Route = createFileRoute("/websites")({
  head: () => ({
    meta: [
      { title: "وبسایت‌های کاربردی — جستجوگر" },
      { name: "description", content: "مجموعه‌ای از وبسایت‌های کاربردی فارسی" },
      { property: "og:title", content: "وبسایت‌های کاربردی — جستجوگر" },
      { property: "og:description", content: "مجموعه‌ای از وبسایت‌های کاربردی فارسی" },
    ],
  }),
  component: WebsitesPage,
});

function WebsitesPage() {
  const [filter, setFilter] = useState("");

  const filteredCategories = websitesData
    .map((cat) => ({
      ...cat,
      sites: cat.sites.filter(
        (s) => s.name.includes(filter) || s.description.includes(filter)
      ),
    }))
    .filter((cat) => cat.sites.length > 0);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold">وبسایت‌های کاربردی</h1>
        <Input
          placeholder="جستجو..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="max-w-xs rounded-xl"
        />
      </div>

      <div className="space-y-10">
        {filteredCategories.map((cat, ci) => (
          <section key={cat.category}>
            <h2 className="mb-4 text-lg font-bold text-primary">{cat.category}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cat.sites.map((site, i) => (
                <motion.div
                  key={site.name}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (ci * 3 + i) * 0.04 }}
                >
                  <a href={site.link} target="_blank" rel="noopener noreferrer">
                    <Card className="transition-shadow hover:shadow-lg">
                      <CardContent className="flex items-start gap-3 p-4">
                        <div className="flex-1">
                          <h3 className="text-sm font-bold">{site.name}</h3>
                          <p className="mt-1 text-xs text-muted-foreground">{site.description}</p>
                        </div>
                        <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                      </CardContent>
                    </Card>
                  </a>
                </motion.div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
