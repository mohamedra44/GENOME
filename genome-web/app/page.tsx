"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Globe, Radio, ShieldCheck, Sparkles } from "lucide-react";

export default function WelcomePage() {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null);
  const [lang, setLang] = useState<"ar" | "en">("ar");

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn === "true") {
      router.replace("/dashboard");
    } else {
      requestAnimationFrame(() => {
        setIsAuthorized(false);
      });
    }
  }, [router]);

  const handleNavigation = () => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn === "true") {
      router.push("/dashboard");
    } else {
      router.push("/auth");
    }
  };

  // تغير الاتجاه على حسب اللغه
  const toggleLanguage = () => {
    setLang((prev) => (prev === "ar" ? "en" : "ar"));
  };

  if (isAuthorized === null) {
    return <div className="min-h-screen bg-[#0A0F1D]" />;
  }

  // ترجمه الصفحة
  const t = {
    ar: {
      dir: "rtl",
      tagline: "تعلم . استكشف . اكتشف",
      title1: "العلوم",
      title2: "تنبض بالحياة",
      desc: "منصة جينوم بتحول العلوم لرحلة بصرية ممتعة، شرح وتجارب تفاعلية مصممة خصيصاً لطلاب المرحلة الإعدادية والثانوية.",
      btnStart: "ابدأ الرحلة الآن",
      btnHasAccount: "لدي حساب بالفعل",
      btnLogin: "دخول",
      securityNote: "بيئة تعليمية آمنة ومجهزة بالكامل للطلاب",
      langText: "EN",
    },
    en: {
      dir: "ltr",
      tagline: "LEARN . EXPLORE . DISCOVER",
      title1: "SCIENCE IS",
      title2: "ALIVE",
      desc: "GENOME platform transforms science into an engaging visual journey. Explanations and interactive experiments tailored for middle and high school students.",
      btnStart: "Start Journey Now",
      btnHasAccount: "I Already Have an Account",
      btnLogin: "Sign In",
      securityNote: "Safe and fully-equipped learning environment for students",
      langText: "عربي",
    },
  }[lang];

  return (
    <div
      dir={t.dir}
      className="relative min-h-screen w-full overflow-x-hidden text-white select-none bg-[#0A0F1D]"
    >
      {/* خلفيات متجاوبة بدون بلور مع حماية جودة العرض لكل مقاس */}
      <div className="absolute inset-0 z-0 h-full w-full overflow-hidden">
        <picture className="h-full w-full">
          {/* 1. موبايل صغير (حتى 639px) */}
          <source media="(max-width: 639px)" srcSet="/375x667.png" />
          {/* 2. موبايل كبير (من 640px حتى 767px) */}
          <source media="(max-width: 767px)" srcSet="/640x768.png" />
          {/* 3. تابلت صغير (من 768px حتى 1023px) */}
          <source media="(max-width: 1023px)" srcSet="/768x1024.png" />
          {/* 4. تابلت كبير / شاشات متوسطة (من 1024px حتى 1279px) */}
          <source media="(max-width: 1279px)" srcSet="/1024x1280.png" />
          {/* 5. ديسك توب وشاشات كبيرة (من 1280px فما فوق) */}
          <img
            src="/hero-bg.png"
            alt="GENOME Background"
            className={`h-full w-full object-cover object-center transition-transform duration-700 ${
              lang === "en" ? "" : "scale-x-[-1]"
            }`}
          />
        </picture>
      </div>

      {/* المحتوى الرئيسي */}
      <div className="relative z-10 flex min-h-screen w-full flex-col justify-between px-3 py-3 sm:px-6 sm:py-4 lg:px-8">
        {/* Navbar */}
        <header className="mx-auto flex w-full max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-[#081c2e]/60 px-3.5 py-2.5 shadow-lg backdrop-blur-md transition-all duration-300 hover:border-white/30 sm:rounded-3xl sm:px-6 sm:py-4">
          <button
            onClick={handleNavigation}
            className="text-start focus:outline-none"
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="relative grid size-8 place-items-center rounded-full border border-[#FFB800]/60 bg-[#FFB800]/10 shadow-[0_0_15px_rgba(255,184,0,0.2)] sm:size-11">
                <Sparkles className="size-4 text-[#FFB800] sm:size-5" />
              </div>

              <div className="flex flex-col text-start justify-center items-center">
                <span className="block text-lg font-black leading-none tracking-wider text-[#D99A46] drop-shadow-[0_2px_8px_rgba(217,154,70,0.3)] sm:text-2xl">
                  GENOME
                </span>
                <span className="block text-[8px] font-bold italic tracking-widest text-white/90 sm:text-[11px] ">
                  EL NADA
                </span>
              </div>
            </div>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-4">
            <button
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/5 px-2.5 py-1.5 text-xs font-semibold backdrop-blur-md transition active:scale-95 sm:px-4 sm:py-2 sm:text-sm"
            >
              <Globe className="size-3.5 text-[#00C2FF] sm:size-4" />
              <span>{t.langText}</span>
            </button>

            <button
              onClick={handleNavigation}
              className="rounded-full bg-linear-to-r from-[#FFB800] via-[#D99A46] to-[#FF8C00] px-3.5 py-1.5 text-xs font-bold text-[#0A0F1D] shadow-[0_0_15px_rgba(255,184,0,0.3)] transition active:scale-95 sm:px-6 sm:py-2.5 sm:text-base"
            >
              {t.btnLogin}
            </button>
          </div>
        </header>

        {/* الكارت الرئيسي */}
        <main className="mx-auto flex w-full max-w-7xl flex-1 items-end justify-center pb-6 pt-6 sm:pb-10 xl:justify-start xl:py-8">
          <div className="w-full max-w-xl rounded-2xl border border-white/15 bg-[#081c2e]/60 p-5 shadow-2xl backdrop-blur-md transition-all duration-300 sm:rounded-3xl sm:p-7 xl:max-w-3xl xl:p-12">
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#00C2FF]/40 bg-[#00C2FF]/10 px-3 py-1 font-mono text-[10px] text-[#00C2FF] sm:mb-4 sm:gap-2 sm:text-xs xl:mb-6">
              <Radio className="size-3 animate-pulse sm:size-3.5" />
              <span>{t.tagline}</span>
            </div>

            <h1 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl xl:text-7xl">
              {t.title1} <br />
              <span className="text-[#FFB800] drop-shadow-[0_0_20px_rgba(255,184,0,0.4)]">
                {t.title2}
              </span>
            </h1>

            <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:mt-4 sm:text-sm xl:mt-6 xl:text-lg">
              {t.desc}
            </p>

            <div className="mt-5 flex w-full flex-col gap-3 sm:mt-6 sm:flex-row sm:gap-4 xl:mt-8">
              <button
                onClick={handleNavigation}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FFB800] px-5 py-3 text-xs font-bold text-[#0A0F1D] shadow-[0_0_20px_rgba(255,184,0,0.3)] transition active:scale-95 sm:w-auto sm:text-sm xl:px-6 xl:py-3.5 xl:text-base"
              >
                <span>{t.btnStart}</span>
                <ArrowRight
                  className={`size-4 ${lang === "ar" ? "rotate-180" : ""}`}
                />
              </button>

              <button
                onClick={handleNavigation}
                className="inline-flex w-full items-center justify-center rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-xs font-bold text-white backdrop-blur-md transition active:scale-95 sm:w-auto sm:text-sm xl:px-6 xl:py-3.5 xl:text-base"
              >
                {t.btnHasAccount}
              </button>
            </div>

            <div className="mt-5 flex items-center gap-2 text-[11px] text-slate-400 sm:mt-6 sm:text-xs xl:mt-10">
              <ShieldCheck className="size-4 shrink-0 text-[#00C2FF]" />
              <span>{t.securityNote}</span>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
