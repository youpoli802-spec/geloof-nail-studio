"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Upload, Sparkles, Loader2, Download } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { FadeIn } from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { uk } from "@/lib/i18n";

const MOCK_DESIGNS = [
  {
    id: "1",
    name: "Елегантність Rose Gold",
    colors: ["#C9A86A", "#E8B4B8", "#F7F3EE"],
    image: "https://images.unsplash.com/photo-1604654896290-9fbd1c2b3c8b?w=400&q=80",
    trend: "Весна 2025",
  },
  {
    id: "2",
    name: "Північний хром",
    colors: ["#111111", "#C0C0C0", "#2C2C2C"],
    image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=400&q=80",
    trend: "Тренд",
  },
  {
    id: "3",
    name: "Мінімалістичний рум'янець",
    colors: ["#F5D0C5", "#FFFFFF", "#E8B4B8"],
    image: "https://images.unsplash.com/photo-1610992081292-7a4a3dc1bfb9?w=400&q=80",
    trend: "Мінімал люкс",
  },
];

export default function AIDesignPage() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [designs, setDesigns] = useState<typeof MOCK_DESIGNS | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setUploadedImage(url);
      setDesigns(null);
    }
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch("/api/ai-design", { method: "POST" });
      if (res.ok) {
        const data = await res.json();
        setDesigns(data.designs);
      } else {
        setDesigns(MOCK_DESIGNS);
      }
    } catch {
      setDesigns(MOCK_DESIGNS);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="pt-24">
      <section className="section-padding bg-beige min-h-screen">
        <div className="container-luxury max-w-4xl">
          <FadeIn>
            <SectionHeader
              subtitle={uk.aiDesign.subtitle}
              title={uk.aiDesign.title}
              description={uk.aiDesign.description}
            />
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <FadeIn direction="left">
              <Card>
                <CardContent className="p-6">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleUpload}
                    className="hidden"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full aspect-[4/3] rounded-xl border-2 border-dashed border-gold/30 flex flex-col items-center justify-center gap-4 hover:border-gold hover:bg-gold/5 transition-all overflow-hidden relative"
                  >
                    {uploadedImage ? (
                      <Image src={uploadedImage} alt={uk.aiDesign.uploadedAlt} fill className="object-cover" />
                    ) : (
                      <>
                        <Upload className="text-gold" size={40} />
                        <div className="text-center">
                          <p className="font-medium text-charcoal">{uk.aiDesign.uploadHand}</p>
                          <p className="text-sm text-muted-foreground mt-1">{uk.aiDesign.uploadFormats}</p>
                        </div>
                      </>
                    )}
                  </button>
                  <Button
                    variant="luxury"
                    className="w-full mt-4"
                    disabled={!uploadedImage || isGenerating}
                    onClick={handleGenerate}
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="animate-spin mr-2" size={18} />
                        {uk.aiDesign.generating}
                      </>
                    ) : (
                      <>
                        <Sparkles size={18} className="mr-2" />
                        {uk.aiDesign.generate}
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </FadeIn>

            <FadeIn direction="right">
              {designs ? (
                <div className="space-y-4">
                  <h3 className="font-display text-xl">{uk.aiDesign.yourDesigns}</h3>
                  {designs.map((design) => (
                    <Card key={design.id} className="overflow-hidden">
                      <CardContent className="p-0 flex">
                        <div className="relative w-24 h-24 shrink-0">
                          <Image src={design.image} alt={design.name} fill className="object-cover" />
                        </div>
                        <div className="p-4 flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-medium">{design.name}</h4>
                              <p className="text-xs text-gold mt-0.5">{design.trend}</p>
                            </div>
                            <Button variant="ghost" size="icon">
                              <Download size={16} />
                            </Button>
                          </div>
                          <div className="flex gap-1.5 mt-2">
                            {design.colors.map((c) => (
                              <div
                                key={c}
                                className="w-5 h-5 rounded-full border border-white shadow-sm"
                                style={{ backgroundColor: c }}
                              />
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  <Button variant="outline" className="w-full" asChild>
                    <a href="/booking">{uk.aiDesign.bookDesign}</a>
                  </Button>
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-center p-8">
                  <div>
                    <Sparkles className="mx-auto text-gold/40 mb-4" size={48} />
                    <p className="text-muted-foreground">{uk.aiDesign.emptyState}</p>
                  </div>
                </div>
              )}
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
