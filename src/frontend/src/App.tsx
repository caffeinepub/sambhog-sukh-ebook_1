import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import { Loader2 } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

const PAYMENT_URL = "https://payments.cashfree.com/forms?code=1000000";

const DEFAULT_CONTENT: Record<string, string> = {
  header_title: "संभोग सुख",
  header_subtitle: "पूर्ण मार्गदर्शिका: वैवाहिक जीवन के आयुर्वेदिक और प्राकृतिक रहस्य",
  hero_tagline: "आयुर्वेद और विज्ञान पर आधारित संपूर्ण गाइड",
  about_heading: "क्या आप अपने निजी जीवन को फिर से खुशहाल और ऊर्जावान बनाना चाहते हैं?",
  about_text:
    "आज की व्यस्त जीवनशैली और तनाव का सबसे बड़ा असर हमारे आपसी रिश्तों और शारीरिक स्वास्थ्य पर पड़ता है। यह ई-बुक विशेष रूप से उन पुरुषों के लिए तैयार की गई है जो बिना किसी हानिकारक दवा के, पूरी तरह प्राकृतिक और वैज्ञानिक तरीके से अपने वैवाहिक जीवन में नया जोश भरना चाहते हैं।",
  benefits_heading: "इस ई-बुक में आपको क्या मिलेगा?",
  benefit_1:
    "मानसिक मजबूती: बिस्तर पर होने वाली घबराहट (Performance Anxiety) को जड़ से खत्म करने के मनोवैज्ञानिक तरीके।",
  benefit_2:
    "प्राकृतिक उपचार: आयुर्वेद की प्राचीन वाजीकरण पद्धति का सही उपयोग, जैसे अश्वगंधा और मूसली के लाभ।",
  benefit_3:
    "व्यावहारिक तकनीकें: पार्टनर के साथ आपसी तालमेल और संतुष्टि के सही तरीके और फोरप्ले का महत्व।",
  benefit_4:
    "डाइट और लाइफस्टाइल: वो खास खाद्य पदार्थ जो प्राकृतिक रूप से आपके शरीर की शक्ति और स्टैमिना को बढ़ाते हैं।",
  whybuy_heading: "आपको यह गाइड क्यों खरीदनी चाहिए?",
  whybuy_1:
    "100% गोपनीय और सुरक्षित: यह एक डिजिटल PDF है जिसे आप पेमेंट के तुरंत बाद डाउनलोड कर सकते हैं। आपकी जानकारी पूरी तरह प्राइवेट रखी जाती है।",
  whybuy_2:
    "सच्ची और सटीक जानकारी: इंटरनेट की आधी-अधूरी और भ्रामक जानकारी के बजाय, यह गाइड विज्ञान और आयुर्वेद पर आधारित है।",
  whybuy_3:
    "नया आत्मविश्वास: यह गाइड आपको न केवल शारीरिक रूप से बल्कि मानसिक रूप से भी बेहतर महसूस कराएगी, जिससे आपके रिश्तों में नयापन आएगा।",
  offer_heading: "सीमित समय का ऑफर",
  offer_text:
    "अभी यह संपूर्ण मार्गदर्शिका मात्र ₹99/- में उपलब्ध है।\nअपने और अपने पार्टनर के सुखद भविष्य के लिए आज ही निवेश करें।",
  cta_button1_text: "हाँ, मुझे भी चाहिए",
  cta_button2_text: "Yes, I want to Buy",
  payment_url: PAYMENT_URL,
  book_image_url:
    "/assets/uploads/Messenger_creation_C9A8C7CC-6DA5-454C-A4DB-DE68156F9A15-2-1.png",
  footer_disclaimer:
    "यह ई-बुक केवल शैक्षिक जानकारी प्रदान करने के लिए है। इसमें दी गई जानकारी किसी चिकित्सीय सलाह का विकल्प नहीं है।",
};

const ADMIN_LABELS: Record<string, string> = {
  header_title: "Header Title (हेडर शीर्षक)",
  header_subtitle: "Header Subtitle (उपशीर्षक)",
  hero_tagline: "Hero Tagline (टैगलाइन)",
  about_heading: "About Heading (परिचय शीर्षक)",
  about_text: "About Text (परिचय पाठ)",
  benefits_heading: "Benefits Heading (लाभ शीर्षक)",
  benefit_1: "Benefit 1 (लाभ 1)",
  benefit_2: "Benefit 2 (लाभ 2)",
  benefit_3: "Benefit 3 (लाभ 3)",
  benefit_4: "Benefit 4 (लाभ 4)",
  whybuy_heading: "Why Buy Heading (क्यों खरीदें शीर्षक)",
  whybuy_1: "Why Buy Point 1 (बिंदु 1)",
  whybuy_2: "Why Buy Point 2 (बिंदु 2)",
  whybuy_3: "Why Buy Point 3 (बिंदु 3)",
  offer_heading: "Offer Heading (ऑफर शीर्षक)",
  offer_text: "Offer Text (ऑफर पाठ)",
  cta_button1_text: "CTA Button 1 Text (बटन 1 पाठ)",
  cta_button2_text: "CTA Button 2 Text (बटन 2 पाठ)",
  payment_url: "Payment URL (भुगतान लिंक)",
  book_image_url: "Book Image URL (किताब छवि लिंक)",
  footer_disclaimer: "Footer Disclaimer (अस्वीकरण)",
};

const LONG_FIELDS = new Set([
  "about_text",
  "offer_text",
  "footer_disclaimer",
  "benefit_1",
  "benefit_2",
  "benefit_3",
  "benefit_4",
  "whybuy_1",
  "whybuy_2",
  "whybuy_3",
]);

const BENEFIT_ICONS: Record<string, string> = {
  benefit_1: "🧠",
  benefit_2: "🌿",
  benefit_3: "💕",
  benefit_4: "🥗",
};

// Price Tag component shown in both Hindi & English
function PriceTag({ lang }: { lang: "hi" | "en" }) {
  const isHindi = lang === "hi";
  return (
    <div
      className="price-blink rounded-2xl px-6 py-5 text-center"
      style={{
        background: "linear-gradient(135deg, #1a0003 0%, #3D0006 100%)",
        border: "3px solid #38bdf8",
        boxShadow: "0 0 20px rgba(56,189,248,0.5), 0 4px 20px rgba(61,0,6,0.5)",
        minWidth: "200px",
      }}
    >
      <p
        className="text-xs font-semibold tracking-widest uppercase mb-2"
        style={{ color: "#38bdf8" }}
      >
        {isHindi ? "⏰ सीमित समय ऑफर" : "⏰ Limited Time Offer"}
      </p>
      <p
        className="text-lg font-bold line-through mb-1"
        style={{ color: "rgba(253,248,240,0.5)" }}
      >
        {isHindi ? "मूल मूल्य: ₹299/-" : "Original Price: ₹299/-"}
      </p>
      <p
        className="font-black"
        style={{
          fontSize: "2rem",
          color: "#facc15",
          textShadow: "0 0 12px rgba(250,204,21,0.7)",
        }}
      >
        {isHindi ? "आज का ऑफर: ₹99/-" : "Today's Offer: ₹99/-"}
      </p>
      <p className="text-xs font-semibold mt-1" style={{ color: "#86efac" }}>
        {isHindi ? "🎉 ₹200 की बचत!" : "🎉 Save ₹200!"}
      </p>
    </div>
  );
}

// Highlighted CTA label — acts as a payment button link
function BuyCtaLabel({ paymentUrl }: { paymentUrl: string }) {
  return (
    <div className="flex flex-col items-center gap-1 w-full">
      {/* Highlighted text box — also a payment button link */}
      <a
        href={paymentUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="cta-label-blink inline-block px-6 py-3 rounded-2xl font-devanagari font-black text-lg md:text-xl text-center no-underline transition-transform duration-200 hover:scale-105 active:scale-95"
        style={{
          background: "linear-gradient(135deg, #facc15 0%, #fbbf24 100%)",
          color: "#3D0006",
          border: "3px solid #E85D04",
          boxShadow:
            "0 0 18px rgba(232,93,4,0.7), 0 4px 16px rgba(250,204,21,0.5)",
          letterSpacing: "0.02em",
        }}
        data-ocid="payment.open_modal_button"
      >
        🛒 खरीदने के लिए यहाँ क्लिक करें
      </a>
      {/* Single large arrow pointing down toward buttons */}
      <span
        className="arrow-flash"
        style={{ fontSize: "4rem", lineHeight: 1, display: "block" }}
      >
        ⬇
      </span>
    </div>
  );
}

export default function App() {
  const { actor, isFetching } = useActor();
  const [contentMap, setContentMap] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(true);

  const [showPasswordDialog, setShowPasswordDialog] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const [adminEdits, setAdminEdits] = useState<Record<string, string>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [initialized, setInitialized] = useState(false);

  const c = useCallback(
    (key: string) => contentMap[key] ?? DEFAULT_CONTENT[key] ?? "",
    [contentMap],
  );

  const loadContent = useCallback(async () => {
    if (!actor) return;
    try {
      const entries = await actor.getContent();
      const map: Record<string, string> = {};
      for (const e of entries) {
        map[e.key] = e.value;
      }
      setContentMap(map);
    } catch (err) {
      console.error("Failed to load content", err);
    } finally {
      setIsLoading(false);
    }
  }, [actor]);

  useEffect(() => {
    if (actor && !isFetching) {
      loadContent();
    }
  }, [actor, isFetching, loadContent]);

  const paymentUrl = c("payment_url") || PAYMENT_URL;

  const handleAdminClick = () => {
    setPasswordInput("");
    setPasswordError(false);
    setShowPasswordDialog(true);
  };

  const handlePasswordSubmit = async () => {
    if (passwordInput === "Hrcm@2021") {
      setShowPasswordDialog(false);
      if (!initialized && actor) {
        try {
          await actor.initialize();
          setInitialized(true);
          await loadContent();
        } catch (err) {
          console.error("Initialize failed", err);
        }
      }
      const current: Record<string, string> = {};
      for (const key of Object.keys(DEFAULT_CONTENT)) {
        current[key] = contentMap[key] ?? DEFAULT_CONTENT[key];
      }
      setAdminEdits(current);
      setShowAdminPanel(true);
    } else {
      setPasswordError(true);
    }
  };

  const handleSaveAll = async () => {
    if (!actor) return;
    setIsSaving(true);
    try {
      const saves = Object.entries(adminEdits).map(([key, value]) =>
        actor.updateContent(key, value),
      );
      await Promise.all(saves);
      await loadContent();
      toast.success("सभी परिवर्तन सहेज लिए गए!");
      setShowAdminPanel(false);
    } catch (err) {
      toast.error("सहेजने में त्रुटि हुई। पुनः प्रयास करें।");
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading && isFetching) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "#3D0006" }}
        data-ocid="app.loading_state"
      >
        <div className="text-center">
          <Loader2
            className="w-10 h-10 animate-spin mx-auto mb-4"
            style={{ color: "#D4AF37" }}
          />
          <p className="font-devanagari text-lg" style={{ color: "#D4AF37" }}>
            लोड हो रहा है...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="font-devanagari" style={{ background: "#FDF8F0" }}>
      <Toaster position="top-center" />

      {/* ═══════════════ HEADER SECTION — Clean & Prominent ═══════════════ */}
      <header
        className="relative overflow-hidden text-center py-12 px-4"
        style={{
          background:
            "linear-gradient(160deg, #3D0006 0%, #6B0F1A 50%, #3D0006 100%)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 30% 50%, rgba(212,175,55,0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(212,175,55,0.06) 0%, transparent 50%)",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="mb-3">
            <span
              className="inline-block text-xs tracking-[0.4em] uppercase font-semibold px-4 py-1 rounded-full border"
              style={{
                color: "#D4AF37",
                borderColor: "rgba(212,175,55,0.4)",
                background: "rgba(212,175,55,0.08)",
              }}
            >
              ✦ प्रीमियम ई-बुक ✦
            </span>
          </div>
          <h1
            className="header-title-outline font-display font-black leading-none tracking-tight"
            style={{
              color: "#D4AF37",
              fontSize: "clamp(3.5rem, 12vw, 7rem)",
            }}
          >
            {c("header_title")}
          </h1>
          <div className="gold-divider" />
          <p
            className="font-devanagari text-base md:text-xl font-medium leading-relaxed max-w-2xl mx-auto"
            style={{
              color: "#F0D060",
              textShadow: "0 1px 4px rgba(0,0,0,0.6)",
            }}
          >
            {c("header_subtitle")}
          </p>
          <div className="gold-divider" />
          <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
            {[
              { icon: "🔒", label: "Secure Payment" },
              { icon: "⚡", label: "Instant Download" },
              { icon: "🛡️", label: "100% Privacy" },
            ].map((badge) => (
              <div
                key={badge.label}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm"
                style={{
                  background: "rgba(212,175,55,0.12)",
                  border: "1px solid rgba(212,175,55,0.35)",
                  color: "#F0D060",
                }}
              >
                <span>{badge.icon}</span>
                <span className="font-medium">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* ═══════════════ HERO SECTION ═══════════════ */}
      <section
        className="py-16 px-4 text-center relative overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #3D0006 0%, #2a0008 40%, #1a0003 100%)",
        }}
      >
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-2xl mx-auto">
          <p
            className="font-devanagari text-sm md:text-base mb-10 tracking-wider"
            style={{ color: "rgba(212,175,55,0.8)" }}
          >
            {c("hero_tagline")}
          </p>

          {/* 3D Book — strict 4:5 ratio */}
          <div
            className="book-3d mx-auto mb-4"
            style={{ display: "inline-block" }}
          >
            <div
              className="book-inner"
              style={{ display: "inline-block", position: "relative" }}
            >
              <div className="book-spine" />
              <div style={{ width: "260px", maxWidth: "80vw" }}>
                <img
                  src={c("book_image_url")}
                  alt="संभोग सुख ई-बुक कवर"
                  className="book-cover"
                  style={{
                    width: "100%",
                    aspectRatio: "4/5",
                    objectFit: "cover",
                    objectPosition: "center",
                    display: "block",
                  }}
                />
              </div>
              <div className="book-shadow" />
            </div>
          </div>

          {/* ── Payment buttons under image ── */}
          <div className="flex flex-col items-center gap-3 mt-8">
            <a
              href={paymentUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="hero.primary_button"
              className="cta-pulse font-devanagari font-bold text-sm text-white rounded-xl px-6 py-3 transition-all duration-200 hover:scale-105 active:scale-95 no-underline"
              style={{
                background: "linear-gradient(135deg, #E85D04, #F97316)",
                boxShadow: "0 4px 18px rgba(232,93,4,0.5)",
              }}
            >
              {c("cta_button1_text")} — ₹99
            </a>
            <a
              href={paymentUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="hero.secondary_button"
              className="font-devanagari font-bold text-sm text-white rounded-xl px-6 py-3 transition-all duration-200 hover:scale-105 active:scale-95 no-underline"
              style={{
                background: "linear-gradient(135deg, #C44D03, #E85D04)",
                boxShadow: "0 4px 18px rgba(232,93,4,0.4)",
              }}
            >
              {c("cta_button2_text")} — ₹99
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════ ABOUT / BENEFITS SECTION ═══════════════ */}
      <section className="py-16 px-4 bg-herb-pattern">
        <div className="max-w-4xl mx-auto">
          <h2
            className="font-display font-bold text-2xl md:text-4xl text-center mb-6 leading-snug"
            style={{ color: "#6B0F1A" }}
          >
            {c("about_heading")}
          </h2>
          <div className="gold-divider" />
          <p
            className="text-base md:text-lg leading-relaxed text-center max-w-3xl mx-auto mb-12"
            style={{ color: "#3D0006" }}
          >
            {c("about_text")}
          </p>

          <h3
            className="font-display font-bold text-xl md:text-3xl text-center mb-8"
            style={{ color: "#6B0F1A" }}
          >
            {c("benefits_heading")}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {(
              ["benefit_1", "benefit_2", "benefit_3", "benefit_4"] as const
            ).map((key, i) => {
              const text = c(key);
              const colonIdx = text.indexOf(":");
              const title =
                colonIdx > -1 ? text.slice(0, colonIdx) : text.slice(0, 20);
              const body =
                colonIdx > -1 ? text.slice(colonIdx + 1).trim() : text;
              return (
                <div
                  key={key}
                  data-ocid={`benefit.item.${i + 1}`}
                  className="rounded-2xl p-6 border transition-transform duration-200 hover:-translate-y-1"
                  style={{
                    background: "#FFF9EE",
                    borderColor: "rgba(212,175,55,0.35)",
                    boxShadow: "0 4px 20px rgba(107,15,26,0.08)",
                  }}
                >
                  <div className="text-3xl mb-3">{BENEFIT_ICONS[key]}</div>
                  <h4
                    className="font-bold text-base md:text-lg mb-2"
                    style={{ color: "#6B0F1A" }}
                  >
                    {title}
                  </h4>
                  <p
                    className="text-sm md:text-base leading-relaxed"
                    style={{ color: "#4a1020" }}
                  >
                    {body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════ WHY BUY SECTION ═══════════════ */}
      <section
        className="py-16 px-4"
        style={{
          background:
            "linear-gradient(135deg, #3D0006 0%, #6B0F1A 60%, #3D0006 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto">
          <h2
            className="font-display font-bold text-2xl md:text-4xl text-center mb-3 leading-snug"
            style={{
              color: "#D4AF37",
              textShadow: "0 2px 8px rgba(0,0,0,0.5)",
            }}
          >
            {c("whybuy_heading")}
          </h2>
          <div className="gold-divider" />
          <div className="flex flex-col gap-5 mt-8">
            {(["whybuy_1", "whybuy_2", "whybuy_3"] as const).map((key, i) => {
              const text = c(key);
              const colonIdx = text.indexOf(":");
              const title = colonIdx > -1 ? text.slice(0, colonIdx) : "";
              const body =
                colonIdx > -1 ? text.slice(colonIdx + 1).trim() : text;
              return (
                <div
                  key={key}
                  data-ocid={`whybuy.item.${i + 1}`}
                  className="flex gap-4 rounded-2xl p-5"
                  style={{
                    background: "rgba(212,175,55,0.08)",
                    border: "1px solid rgba(212,175,55,0.3)",
                  }}
                >
                  <span
                    className="text-2xl mt-0.5 flex-shrink-0"
                    style={{ color: "#D4AF37" }}
                  >
                    ✔
                  </span>
                  <div>
                    {title && (
                      <p
                        className="font-bold text-base mb-1"
                        style={{ color: "#F0D060" }}
                      >
                        {title}
                      </p>
                    )}
                    <p
                      className="text-sm md:text-base leading-relaxed"
                      style={{ color: "rgba(253,248,240,0.85)" }}
                    >
                      {body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════ OFFER SECTION ═══════════════ */}
      <section className="py-16 px-4 text-center bg-offer-gradient">
        <div className="max-w-2xl mx-auto">
          <div
            className="inline-block px-6 py-1.5 rounded-full text-sm font-bold mb-6 tracking-widest uppercase"
            style={{ background: "#6B0F1A", color: "#D4AF37" }}
          >
            ⏰ सीमित समय
          </div>
          <h2
            className="font-display font-black text-3xl md:text-5xl mb-4"
            style={{ color: "#3D0006" }}
          >
            {c("offer_heading")}
          </h2>

          {/* Price Tags — Hindi & English, blinking */}
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center my-8">
            <PriceTag lang="hi" />
            <PriceTag lang="en" />
          </div>

          <div
            className="rounded-2xl p-5 mb-8"
            style={{
              background: "rgba(107,15,26,0.07)",
              border: "1px solid rgba(107,15,26,0.2)",
            }}
          >
            {c("offer_text")
              .split("\n")
              .map((line) => (
                <p
                  key={line}
                  className="text-base md:text-lg leading-relaxed"
                  style={{ color: "#3D0006" }}
                >
                  {line}
                </p>
              ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ FINAL PAYMENT SECTION (bottom of page) ═══════════════ */}
      <section
        className="py-10 px-4 text-center"
        style={{
          background: "linear-gradient(135deg, #1a0003 0%, #3D0006 100%)",
          borderTop: "2px solid #38bdf8",
        }}
      >
        <div className="max-w-xl mx-auto flex flex-col items-center gap-0">
          {/* CTA label (as payment button) + single big arrow pointing DOWN */}
          <BuyCtaLabel paymentUrl={paymentUrl} />

          {/* Payment buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center w-full">
            <a
              href={paymentUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="payment.primary_button"
              className="cta-pulse font-devanagari font-bold text-sm text-white rounded-xl px-6 py-3 transition-all duration-200 hover:scale-105 active:scale-95 no-underline"
              style={{
                background: "linear-gradient(135deg, #E85D04, #F97316)",
                boxShadow: "0 4px 18px rgba(232,93,4,0.5)",
              }}
            >
              {c("cta_button1_text")} — ₹99
            </a>
            <a
              href={paymentUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="payment.secondary_button"
              className="font-devanagari font-bold text-sm text-white rounded-xl px-6 py-3 transition-all duration-200 hover:scale-105 active:scale-95 no-underline"
              style={{
                background: "linear-gradient(135deg, #C44D03, #E85D04)",
                boxShadow: "0 4px 18px rgba(232,93,4,0.4)",
              }}
            >
              {c("cta_button2_text")} — ₹99
            </a>
          </div>

          {/* Single large arrow pointing UP from below toward buttons */}
          <span
            className="arrow-flash mt-1"
            style={{ fontSize: "4rem", lineHeight: 1, display: "block" }}
          >
            ⬆
          </span>

          {/* CTA label below — also a payment button link */}
          <a
            href={paymentUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="payment.open_modal_button"
            className="cta-label-blink inline-block px-6 py-3 rounded-2xl font-devanagari font-black text-lg md:text-xl text-center mt-1 no-underline transition-transform duration-200 hover:scale-105 active:scale-95"
            style={{
              background: "linear-gradient(135deg, #facc15 0%, #fbbf24 100%)",
              color: "#3D0006",
              border: "3px solid #E85D04",
              boxShadow:
                "0 0 18px rgba(232,93,4,0.7), 0 4px 16px rgba(250,204,21,0.5)",
              letterSpacing: "0.02em",
            }}
          >
            🛒 खरीदने के लिए यहाँ क्लिक करें
          </a>
        </div>
      </section>

      {/* ═══════════════ FOOTER ═══════════════ */}
      <footer
        className="py-10 px-4 text-center"
        style={{ background: "#3D0006" }}
      >
        <div className="gold-divider" style={{ margin: "0 auto 1.5rem" }} />
        <p
          className="text-xs md:text-sm leading-relaxed max-w-2xl mx-auto mb-4"
          style={{ color: "rgba(253,248,240,0.55)" }}
        >
          {c("footer_disclaimer")}
        </p>
        <p className="text-xs" style={{ color: "rgba(212,175,55,0.4)" }}>
          © {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
            style={{ color: "rgba(212,175,55,0.5)" }}
          >
            Built with ❤️ using caffeine.ai
          </a>
        </p>
      </footer>

      {/* ═══════════════ ADMIN DOT BUTTON ═══════════════ */}
      <button
        type="button"
        onClick={handleAdminClick}
        data-ocid="admin.open_modal_button"
        className="fixed bottom-4 left-4 z-50 rounded-full transition-opacity hover:opacity-80 focus:outline-none"
        style={{
          width: "14px",
          height: "14px",
          background: "#000",
          opacity: 0.4,
          border: "none",
          cursor: "pointer",
        }}
        title="Admin"
        aria-label="Admin Panel"
      />

      {/* ═══════════════ PASSWORD DIALOG ═══════════════ */}
      <Dialog open={showPasswordDialog} onOpenChange={setShowPasswordDialog}>
        <DialogContent
          className="max-w-sm"
          data-ocid="admin.dialog"
          style={{ background: "#FDF8F0", border: "1px solid #D4AF37" }}
        >
          <DialogHeader>
            <DialogTitle
              className="font-devanagari text-center"
              style={{ color: "#6B0F1A" }}
            >
              🔐 Admin Access
            </DialogTitle>
          </DialogHeader>
          <div className="py-2">
            <Label
              htmlFor="admin-password"
              className="text-sm font-medium"
              style={{ color: "#3D0006" }}
            >
              Password
            </Label>
            <Input
              id="admin-password"
              type="password"
              value={passwordInput}
              onChange={(e) => {
                setPasswordInput(e.target.value);
                setPasswordError(false);
              }}
              onKeyDown={(e) => e.key === "Enter" && handlePasswordSubmit()}
              placeholder="Enter admin password"
              data-ocid="admin.input"
              className="mt-1"
              style={{ borderColor: passwordError ? "#E85D04" : undefined }}
            />
            {passwordError && (
              <p
                className="text-xs mt-1"
                style={{ color: "#E85D04" }}
                data-ocid="admin.error_state"
              >
                गलत पासवर्ड। पुनः प्रयास करें।
              </p>
            )}
          </div>
          <DialogFooter className="gap-2">
            <button
              type="button"
              onClick={() => setShowPasswordDialog(false)}
              data-ocid="admin.cancel_button"
              className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              style={{ background: "rgba(107,15,26,0.1)", color: "#6B0F1A" }}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handlePasswordSubmit}
              data-ocid="admin.confirm_button"
              className="px-4 py-2 rounded-lg text-sm font-bold text-white transition-colors"
              style={{ background: "#6B0F1A" }}
            >
              Enter
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ═══════════════ ADMIN PANEL ═══════════════ */}
      <Dialog open={showAdminPanel} onOpenChange={setShowAdminPanel}>
        <DialogContent
          className="max-w-2xl w-full"
          style={{
            background: "#FDF8F0",
            border: "1px solid #D4AF37",
            maxHeight: "90vh",
            display: "flex",
            flexDirection: "column",
          }}
          data-ocid="admin.dialog"
        >
          <DialogHeader className="flex-shrink-0">
            <DialogTitle
              className="font-devanagari text-xl font-bold"
              style={{ color: "#6B0F1A" }}
            >
              ✏️ Admin Panel — सामग्री संपादक
            </DialogTitle>
          </DialogHeader>

          <ScrollArea className="flex-1 pr-2" style={{ maxHeight: "60vh" }}>
            <div className="flex flex-col gap-5 py-2">
              {Object.keys(DEFAULT_CONTENT).map((key) => (
                <div key={key}>
                  <Label
                    htmlFor={`admin-field-${key}`}
                    className="text-xs font-semibold mb-1 block"
                    style={{ color: "#6B0F1A" }}
                  >
                    {ADMIN_LABELS[key] || key}
                  </Label>
                  {LONG_FIELDS.has(key) ? (
                    <Textarea
                      id={`admin-field-${key}`}
                      value={adminEdits[key] ?? ""}
                      onChange={(e) =>
                        setAdminEdits((prev) => ({
                          ...prev,
                          [key]: e.target.value,
                        }))
                      }
                      rows={3}
                      className="text-sm"
                      style={{
                        borderColor: "rgba(107,15,26,0.3)",
                        resize: "vertical",
                      }}
                    />
                  ) : (
                    <Input
                      id={`admin-field-${key}`}
                      value={adminEdits[key] ?? ""}
                      onChange={(e) =>
                        setAdminEdits((prev) => ({
                          ...prev,
                          [key]: e.target.value,
                        }))
                      }
                      className="text-sm"
                      style={{ borderColor: "rgba(107,15,26,0.3)" }}
                    />
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>

          <DialogFooter
            className="flex-shrink-0 pt-4 gap-2 border-t"
            style={{ borderColor: "rgba(212,175,25,0.3)" }}
          >
            <button
              type="button"
              onClick={() => setShowAdminPanel(false)}
              data-ocid="admin.cancel_button"
              className="px-5 py-2.5 rounded-xl text-sm font-medium transition-colors"
              style={{ background: "rgba(107,15,26,0.1)", color: "#6B0F1A" }}
              disabled={isSaving}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSaveAll}
              data-ocid="admin.save_button"
              disabled={isSaving}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white transition-colors"
              style={{
                background: "linear-gradient(135deg, #6B0F1A, #8B1A2A)",
              }}
            >
              {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
              {isSaving ? "सहेजा जा रहा है..." : "💾 Save All / सहेजें"}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
