import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Moon, Sun, Type, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useSettings } from "@/lib/store";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "تنظیمات — جستجوگر" },
      { name: "description", content: "تنظیمات کاربری" },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  const { settings, setSettings } = useSettings();

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-8 text-2xl font-bold">تنظیمات</h1>

      <div className="space-y-5">
        {/* Theme */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Card>
            <CardContent className="flex items-center justify-between p-5">
              <div className="flex items-center gap-3">
                {settings.theme === "dark" ? <Moon className="h-5 w-5 text-primary" /> : <Sun className="h-5 w-5 text-primary" />}
                <div>
                  <p className="font-bold">حالت نمایش</p>
                  <p className="text-sm text-muted-foreground">{settings.theme === "dark" ? "تاریک" : "روشن"}</p>
                </div>
              </div>
              <Button
                variant="outline"
                className="rounded-xl"
                onClick={() => setSettings({ theme: settings.theme === "dark" ? "light" : "dark" })}
              >
                {settings.theme === "dark" ? "روشن" : "تاریک"}
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Font size */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-3 mb-4">
                <Type className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-bold">اندازه فونت</p>
                  <p className="text-sm text-muted-foreground">
                    {settings.fontSize === "small" ? "کوچک" : settings.fontSize === "medium" ? "متوسط" : "بزرگ"}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                {(["small", "medium", "large"] as const).map((size) => (
                  <Button
                    key={size}
                    variant={settings.fontSize === size ? "default" : "outline"}
                    className="flex-1 rounded-xl"
                    onClick={() => setSettings({ fontSize: size })}
                  >
                    {size === "small" ? "کوچک" : size === "medium" ? "متوسط" : "بزرگ"}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Search filter */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}>
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-3 mb-4">
                <Globe className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-bold">فیلتر جستجو</p>
                  <p className="text-sm text-muted-foreground">
                    {settings.searchFilter === "iranian" ? "فقط سایت‌های ایرانی" : "تمام وبسایت‌ها"}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant={settings.searchFilter === "all" ? "default" : "outline"}
                  className="flex-1 rounded-xl"
                  onClick={() => setSettings({ searchFilter: "all" })}
                >
                  همه
                </Button>
                <Button
                  variant={settings.searchFilter === "iranian" ? "default" : "outline"}
                  className="flex-1 rounded-xl"
                  onClick={() => setSettings({ searchFilter: "iranian" })}
                >
                  فقط ایرانی
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
