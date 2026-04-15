import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { servicesData, type ServiceItem } from "@/lib/data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "خدمات — جستجوگر" },
      { name: "description", content: "مشاهده و ثبت خدمات حرفه‌ای" },
      { property: "og:title", content: "خدمات — جستجوگر" },
      { property: "og:description", content: "مشاهده و ثبت خدمات حرفه‌ای" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const [filter, setFilter] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [services, setServices] = useState<ServiceItem[]>(servicesData);
  const [form, setForm] = useState({ title: "", description: "", price: "", image: "", link: "" });

  const filtered = services.filter(
    (s) => s.title.includes(filter) || s.description.includes(filter)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.description) return;
    const newService: ServiceItem = {
      id: Date.now().toString(),
      title: form.title,
      description: form.description,
      price: form.price || undefined,
      image: form.image || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
      link: form.link || undefined,
    };
    setServices((prev) => [newService, ...prev]);
    setForm({ title: "", description: "", price: "", image: "", link: "" });
    setShowForm(false);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold">خدمات</h1>
        <div className="flex gap-2">
          <Input
            placeholder="جستجوی خدمات..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="max-w-xs rounded-xl"
          />
          <Button variant="outline" className="rounded-xl" onClick={() => setShowForm(!showForm)}>
            {showForm ? "بستن" : "ثبت خدمت"}
          </Button>
        </div>
      </div>

      {showForm && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}>
          <Card className="mb-8">
            <CardContent className="p-5">
              <h2 className="mb-4 text-lg font-bold">ثبت خدمت جدید</h2>
              <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2">
                <Input placeholder="عنوان *" value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} className="rounded-xl" />
                <Input placeholder="قیمت" value={form.price} onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))} className="rounded-xl" />
                <Input placeholder="توضیحات *" value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} className="rounded-xl sm:col-span-2" />
                <Input placeholder="آدرس تصویر" value={form.image} onChange={(e) => setForm((p) => ({ ...p, image: e.target.value }))} className="rounded-xl" />
                <Input placeholder="لینک" value={form.link} onChange={(e) => setForm((p) => ({ ...p, link: e.target.value }))} className="rounded-xl" />
                <div className="sm:col-span-2">
                  <Button type="submit" className="rounded-xl">ثبت</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((s, i) => (
          <motion.div key={s.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
            <Card className="overflow-hidden transition-shadow hover:shadow-lg">
              <img src={s.image} alt={s.title} className="h-44 w-full object-cover" loading="lazy" />
              <CardContent className="p-4">
                <h3 className="mb-1 text-base font-bold">{s.title}</h3>
                <p className="mb-3 text-sm text-muted-foreground">{s.description}</p>
                {s.price && <p className="mb-3 text-sm font-semibold text-primary">{s.price}</p>}
                <Button size="sm" className="w-full rounded-xl">مشاهده / خرید</Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
