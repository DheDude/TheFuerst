import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ScanLine, Camera, Plus, Check, Flag, X } from "lucide-react";
import { BackHeader } from "../components/BackHeader";
import { FLAG_DEMO_ARTICLE, FLAG_TICKET_ID } from "../data";

type Step = "scan" | "form" | "done";

export default function FlaggingScreen() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("scan");
  const [description, setDescription] = useState("");
  const [photos, setPhotos] = useState<number[]>([]);

  const addPhoto = () => setPhotos((p) => (p.length >= 3 ? p : [...p, p.length]));
  const removePhoto = (idx: number) => setPhotos((p) => p.filter((x) => x !== idx));

  return (
    <motion.div
      className="absolute inset-0 bg-[#F8F6EC] flex flex-col overflow-y-auto"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div style={{ backgroundColor: "#26422B" }}>
        <BackHeader title="Defekt melden" dark onBack={() => navigate("/profile")} />
      </div>

      {/* Step: scan */}
      {step === "scan" && (
        <div className="flex-1 flex flex-col px-5 py-6">
          <p className="text-[14px] text-[#8A8674] leading-relaxed mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
            Du hast in der Umkleide einen Mangel entdeckt? Scanne das Etikett des
            Artikels, um ihn als beschädigt zu melden.
          </p>
          <div
            className="rounded-2xl flex flex-col items-center justify-center gap-3"
            style={{ border: "2px dashed #C9C3B2", minHeight: 220 }}
          >
            <ScanLine size={48} color="#A8854A" strokeWidth={1.5} />
            <span className="text-[13px] text-[#8A8674]" style={{ fontFamily: "'Inter', sans-serif" }}>
              Etikett ins Bild halten
            </span>
          </div>
          <div className="flex-1" />
          <button
            onClick={() => setStep("form")}
            className="w-full h-14 flex items-center justify-center active:scale-[0.98] transition-transform"
            style={{ backgroundColor: "#A8854A" }}
          >
            <span className="text-white text-[15px] tracking-[0.08em] uppercase" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
              Etikett scannen
            </span>
          </button>
        </div>
      )}

      {/* Step: form */}
      {step === "form" && (
        <div className="flex-1 flex flex-col px-5 py-6 gap-6">
          {/* Scanned article */}
          <div>
            <span className="text-[11px] tracking-[0.18em] uppercase text-[#8A8674] block mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
              Gescannter Artikel
            </span>
            <div className="bg-white rounded-2xl border border-[#E8E3D6] px-4 py-4 flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-none" style={{ backgroundColor: "#26422B" }}>
                <Flag size={18} color="#F4F1E4" strokeWidth={1.8} />
              </div>
              <div>
                <p className="text-[15px] text-[#26422B]" style={{ fontFamily: "'Fraunces', serif" }}>
                  {FLAG_DEMO_ARTICLE.name}
                </p>
                <p className="text-[12px] text-[#8A8674]" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Art. {FLAG_DEMO_ARTICLE.articleId} · {FLAG_DEMO_ARTICLE.drop}
                </p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="text-[11px] tracking-[0.18em] uppercase text-[#8A8674] block mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
              Was ist beschädigt?
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="z. B. offene Naht am linken Ärmel"
              className="w-full rounded-xl border border-[#E8E3D6] bg-white p-3 text-[#26422B] text-[14px] outline-none placeholder:text-[#C9C3B2] focus:border-[#26422B] transition-colors resize-none"
              style={{ fontFamily: "'Inter', sans-serif" }}
            />
          </div>

          {/* Photos (mocked) */}
          <div>
            <span className="text-[11px] tracking-[0.18em] uppercase text-[#8A8674] block mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
              Fotos (optional)
            </span>
            <div className="flex gap-2.5 flex-wrap">
              {photos.map((id) => (
                <div
                  key={id}
                  className="relative w-16 h-16 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: "#E8E3D6" }}
                >
                  <Camera size={20} color="#8A8674" />
                  <button
                    onClick={() => removePhoto(id)}
                    className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#26422B" }}
                  >
                    <X size={11} color="#F4F1E4" />
                  </button>
                </div>
              ))}
              {photos.length < 3 && (
                <button
                  onClick={addPhoto}
                  className="w-16 h-16 rounded-xl flex flex-col items-center justify-center gap-1 active:scale-95 transition-transform"
                  style={{ border: "1px dashed #C9C3B2", backgroundColor: "white" }}
                >
                  <Plus size={18} color="#8A8674" />
                  <span className="text-[9px] text-[#8A8674]" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Foto
                  </span>
                </button>
              )}
            </div>
          </div>

          <div className="flex-1" />
          <button
            onClick={() => setStep("done")}
            className="w-full h-14 flex items-center justify-center active:scale-[0.98] transition-transform"
            style={{ backgroundColor: "#A8854A" }}
          >
            <span className="text-white text-[15px] tracking-[0.08em] uppercase" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
              Als beschädigt melden
            </span>
          </button>
        </div>
      )}

      {/* Step: done */}
      {step === "done" && (
        <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
            style={{ backgroundColor: "rgba(168,133,74,0.16)" }}
          >
            <Check size={30} color="#A8854A" strokeWidth={2.5} />
          </div>
          <h1 className="text-[26px] text-[#26422B] mb-2" style={{ fontFamily: "'Fraunces', serif", fontWeight: 400 }}>
            Meldung erfasst
          </h1>
          <p className="text-[13px] text-[#8A8674] leading-relaxed mb-5" style={{ fontFamily: "'Inter', sans-serif" }}>
            Ticket {FLAG_TICKET_ID} · Artikel {FLAG_DEMO_ARTICLE.articleId}
          </p>
          <div className="w-full bg-white rounded-2xl border border-[#E8E3D6] p-4 mb-8">
            <p className="text-[13px] text-[#26422B] leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
              Bitte lege das Teil auf den Return-Ständer an der Umkleide. Unser Team
              prüft die Meldung.
            </p>
          </div>
          <button
            onClick={() => navigate("/profile")}
            className="w-full h-14 flex items-center justify-center active:scale-[0.98] transition-transform"
            style={{ backgroundColor: "#26422B" }}
          >
            <span className="text-white text-[15px] tracking-[0.08em] uppercase" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
              Fertig
            </span>
          </button>
        </div>
      )}
    </motion.div>
  );
}
