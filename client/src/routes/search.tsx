import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { sampleImages, sampleVideos } from "@/lib/data";
import { SpinnerLoading } from "@/components/loading";
import { SearchResultType } from "@/types";

const searchSchema = z.object({
  q: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/search")({
  validateSearch: zodValidator(searchSchema),
  head: () => ({
    meta: [
      { title: "نتایج جستجو — جستجوگر" },
      { name: "description", content: "نتایج جستجو" },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const [searchResult, setSearchResult] = useState<SearchResultType | null>(
    null,
  );
  const [AIAnswer, setAIAnswer] = useState<string | null>(null);

  useEffect(() => {
    const getSearch = async () => {
      try {
        // Get search result
        const result = await fetch(
          `${import.meta.env.VITE_API_URL}/search?q=${q}`,
        );

        const data = await result.json();

        setSearchResult(data.results.slice(1));

        // Get AI result
        const body = JSON.stringify({
          query: q,
          searchResults: { query: q, results: data.resultsForAI },
          hasMore: false,
          timeTaken: null,
          showingResultsFor: null,
          cacheStatus: "HIT",
        });

        const AIResult = await fetch(
          `${import.meta.env.VITE_API_URL}/ai-answer`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body,
          },
        );

        const AIdata = await AIResult.json();
        console.log(AIdata);
        setAIAnswer(AIdata.answer);
      } catch (error) {
        console.error(error);
      }
    };

    getSearch();
  }, [q]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="mb-2 text-lg text-muted-foreground">
        نتایج جستجو برای:{" "}
        <span className="font-bold text-foreground">{q || "—"}</span>
      </h1>
      {!searchResult ? (
        <SpinnerLoading />
      ) : (
        <Tabs dir="rtl" defaultValue="all" className="mt-6">
          <TabsList className="w-full justify-start">
            <TabsTrigger value="all">همه</TabsTrigger>
            <TabsTrigger value="images">تصاویر</TabsTrigger>
            <TabsTrigger value="videos">ویدیوها</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-6 space-y-6">
            {/* AI Answer */}
            {AIAnswer && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card className="border-primary/20 bg-primary/5">
                  <CardContent className="p-5">
                    <p className="mb-2 text-xs font-semibold text-primary">
                      پاسخ هوش مصنوعی
                    </p>
                    <div className="whitespace-pre-wrap text-sm leading-loose">
                      {AIAnswer}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Web Results */}
            <div className="space-y-5">
              {searchResult?.map((r, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <a
                    href={r.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group"
                  >
                    <p className="text-xs text-muted-foreground">{r.site}</p>
                    <h3 className="text-base font-bold text-primary group-hover:underline">
                      {r.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {r.description}
                    </p>
                  </a>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="images" className="mt-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {sampleImages.map((src, i) => (
                <motion.img
                  key={i}
                  src={src}
                  alt={`تصویر ${i + 1}`}
                  className="aspect-video w-full rounded-xl object-cover"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  loading="lazy"
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="videos" className="mt-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {sampleVideos.map((v, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Card className="overflow-hidden">
                    <img
                      src={v.thumbnail}
                      alt={v.title}
                      className="aspect-video w-full object-cover"
                      loading="lazy"
                    />
                    <CardContent className="p-3">
                      <h3 className="text-sm font-bold">{v.title}</h3>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
