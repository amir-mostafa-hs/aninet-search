import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import type { NewsItem } from "@/lib/data";

export function NewsCard({ item, index }: { item: NewsItem; index: number }) {
  const [open, setOpen] = useState(false);
  const isLong = item.content.length > 150;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.08 }}
      >
        <Card className="overflow-hidden transition-shadow hover:shadow-lg">
          {item.image && (
            <img
              src={item.image}
              alt={item.title}
              className="h-44 w-full object-cover"
              loading="lazy"
            />
          )}
          <CardContent className={item.image ? "p-4" : "p-5"}>
            <p className="mb-1 text-xs text-muted-foreground">{item.date}</p>
            <h3 className="mb-2 text-base font-bold leading-relaxed">{item.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {item.summary.length > 100 ? item.summary.slice(0, 100) + "..." : item.summary}
            </p>
            {isLong && (
              <button
                onClick={() => setOpen(true)}
                className="mt-3 text-sm font-medium text-primary hover:underline"
              >
                مشاهده بیشتر
              </button>
            )}
          </CardContent>
        </Card>
      </motion.div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[80vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-lg leading-relaxed">{item.title}</DialogTitle>
            <DialogDescription className="text-xs">{item.date}</DialogDescription>
          </DialogHeader>
          {item.image && (
            <img src={item.image} alt={item.title} className="w-full rounded-lg object-cover" />
          )}
          <div className="whitespace-pre-wrap text-sm leading-loose text-foreground">
            {item.content}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
