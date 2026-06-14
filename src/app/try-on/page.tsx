"use client";

import { useState, useRef, useEffect } from "react";
import { Camera, Palette, Circle, Ruler, RotateCcw } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { FadeIn } from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { uk } from "@/lib/i18n";

const NAIL_COLORS = [
  { name: uk.tryOn.colors.roseGold, hex: "#C9A86A" },
  { name: uk.tryOn.colors.blush, hex: "#E8B4B8" },
  { name: uk.tryOn.colors.nude, hex: "#F5D0C5" },
  { name: uk.tryOn.colors.classicRed, hex: "#C41E3A" },
  { name: uk.tryOn.colors.midnight, hex: "#111111" },
  { name: uk.tryOn.colors.pearlWhite, hex: "#F7F3EE" },
  { name: uk.tryOn.colors.burgundy, hex: "#722F37" },
  { name: uk.tryOn.colors.champagne, hex: "#F7E7CE" },
];

const NAIL_SHAPES = [
  uk.tryOn.shapes.round,
  uk.tryOn.shapes.square,
  uk.tryOn.shapes.oval,
  uk.tryOn.shapes.almond,
  uk.tryOn.shapes.coffin,
  uk.tryOn.shapes.stiletto,
];

const NAIL_LENGTHS = [
  uk.tryOn.lengths.short,
  uk.tryOn.lengths.medium,
  uk.tryOn.lengths.long,
  uk.tryOn.lengths.extraLong,
];

export default function TryOnPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [selectedColor, setSelectedColor] = useState(NAIL_COLORS[0]);
  const [selectedShape, setSelectedShape] = useState(NAIL_SHAPES[3]);
  const [selectedLength, setSelectedLength] = useState(NAIL_LENGTHS[1]);
  const [cameraError, setCameraError] = useState<string | null>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: 640, height: 480 },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraOn(true);
        setCameraError(null);
      }
    } catch {
      setCameraError(uk.tryOn.cameraDenied);
    }
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((t) => t.stop());
      videoRef.current.srcObject = null;
      setIsCameraOn(false);
    }
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  return (
    <div className="pt-24">
      <section className="section-padding bg-beige min-h-screen">
        <div className="container-luxury">
          <FadeIn>
            <SectionHeader
              subtitle={uk.tryOn.subtitle}
              title={uk.tryOn.title}
              description={uk.tryOn.description}
            />
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="relative aspect-[4/3] bg-charcoal">
                    {isCameraOn ? (
                      <>
                        <video
                          ref={videoRef}
                          autoPlay
                          playsInline
                          muted
                          className="w-full h-full object-cover"
                        />
                        <div
                          className="absolute inset-0 pointer-events-none mix-blend-multiply opacity-30"
                          style={{ backgroundColor: selectedColor.hex }}
                        />
                        <div className="absolute bottom-4 left-4 right-4 glass rounded-xl p-3 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div
                              className="w-8 h-8 rounded-full border-2 border-white shadow"
                              style={{ backgroundColor: selectedColor.hex }}
                            />
                            <div>
                              <p className="text-sm font-medium">{selectedColor.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {selectedShape} · {selectedLength}
                              </p>
                            </div>
                          </div>
                          <Button variant="ghost" size="sm" onClick={stopCamera}>
                            <RotateCcw size={14} />
                          </Button>
                        </div>
                      </>
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8 text-center">
                        <Camera size={48} className="mb-4 opacity-50" />
                        {cameraError ? (
                          <p className="text-sm text-red-300 mb-4">{cameraError}</p>
                        ) : (
                          <p className="text-sm opacity-70 mb-4">{uk.tryOn.enableCamera}</p>
                        )}
                        <Button variant="luxury" onClick={startCamera}>
                          <Camera size={16} className="mr-2" />
                          {uk.tryOn.startCamera}
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            <FadeIn direction="right">
              <div className="space-y-6">
                <Card>
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <Palette size={18} className="text-gold" />
                      <Label>{uk.tryOn.color}</Label>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {NAIL_COLORS.map((color) => (
                        <button
                          key={color.hex}
                          onClick={() => setSelectedColor(color)}
                          className={`w-full aspect-square rounded-lg border-2 transition-all ${
                            selectedColor.hex === color.hex
                              ? "border-gold scale-110 shadow-md"
                              : "border-transparent"
                          }`}
                          style={{ backgroundColor: color.hex }}
                          title={color.name}
                        />
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <Circle size={18} className="text-gold" />
                      <Label>{uk.tryOn.shape}</Label>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {NAIL_SHAPES.map((shape) => (
                        <button
                          key={shape}
                          onClick={() => setSelectedShape(shape)}
                          className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                            selectedShape === shape
                              ? "bg-gold text-white"
                              : "bg-beige text-charcoal hover:bg-gold/10"
                          }`}
                        >
                          {shape}
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <Ruler size={18} className="text-gold" />
                      <Label>{uk.tryOn.length}</Label>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {NAIL_LENGTHS.map((length) => (
                        <button
                          key={length}
                          onClick={() => setSelectedLength(length)}
                          className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                            selectedLength === length
                              ? "bg-gold text-white"
                              : "bg-beige text-charcoal hover:bg-gold/10"
                          }`}
                        >
                          {length}
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Button variant="luxury" className="w-full" asChild>
                  <a href="/booking">{uk.tryOn.bookLook}</a>
                </Button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
