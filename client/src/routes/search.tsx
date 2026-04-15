import { createFileRoute } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { sampleSearchResults, sampleImages, sampleVideos } from "@/lib/data";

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

  const aiAnswer = q
    ? `بر اساس جستجوی شما برای "${q}":\n\nهوش مصنوعی (AI) مجموعه\u200cای از فناوری\u200cها و الگوریتم\u200cهایی است که به ماشین\u200cها امکان یادگیری، تصمیم\u200cگیری و انجام وظایف هوشمندانه را می\u200cدهد.\n\nکاربردهای اصلی شامل:\n• پردازش زبان طبیعی\n• بینایی ماشین\n• سیستم\u200cهای توصیه\u200cگر\n• رباتیک`
    : "";

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="mb-2 text-lg text-muted-foreground">
        نتایج جستجو برای: <span className="font-bold text-foreground">{q || "—"}</span>
      </h1>

      <Tabs defaultValue="all" className="mt-6">
        <TabsList className="w-full justify-start">
          <TabsTrigger value="all">همه</TabsTrigger>
          <TabsTrigger value="images">تصاویر</TabsTrigger>
          <TabsTrigger value="videos">ویدیوها</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6 space-y-6">
          {/* AI Answer */}
          {aiAnswer && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="border-primary/20 bg-primary/5">
                <CardContent className="p-5">
                  <p className="mb-2 text-xs font-semibold text-primary">پاسخ هوش مصنوعی</p>
                  <div className="whitespace-pre-wrap text-sm leading-loose">{aiAnswer}</div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Web Results */}
          <div className="space-y-5">
            {sampleSearchResults.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="block group">
                  <p className="text-xs text-muted-foreground">{r.url}</p>
                  <h3 className="text-base font-bold text-primary group-hover:underline">{r.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{r.description}</p>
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
                  <img src={v.thumbnail} alt={v.title} className="aspect-video w-full object-cover" loading="lazy" />
                  <CardContent className="p-3">
                    <h3 className="text-sm font-bold">{v.title}</h3>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
