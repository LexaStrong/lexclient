import { WizardProvider } from "@/components/wizard/WizardContext";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, MessageCircle, ShieldCheck, Mail } from "lucide-react";

export default function WizardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "233535548343";

  const cleanWhatsappNumber = whatsappNumber.replace(/[^0-9]/g, "");

  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-50 flex flex-col justify-between">
      {/* Dynamic Background Gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[30%] -left-[15%] w-[65%] h-[65%] rounded-full bg-blue-400/15 mix-blend-multiply filter blur-[120px] animate-pulse duration-10000" />
        <div className="absolute top-[30%] -right-[15%] w-[55%] h-[55%] rounded-full bg-indigo-400/15 mix-blend-multiply filter blur-[120px] animate-pulse duration-10000 delay-1000" />
        <div className="absolute -bottom-[30%] left-[10%] w-[65%] h-[65%] rounded-full bg-teal-400/15 mix-blend-multiply filter blur-[120px] animate-pulse duration-10000 delay-2000" />
      </div>

      {/* Top Header Navigation */}
      <header className="relative z-20 border-b border-slate-200/80 bg-white/75 backdrop-blur-md sticky top-0">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <a
              href="https://lextechgh.vercel.app/"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 px-3 py-1.5 rounded-full transition-all shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Main Site</span>
            </a>

            <div className="h-4 w-px bg-slate-300 hidden sm:block shrink-0" />

            <Link href="/" className="flex items-center gap-2.5 group min-w-0">
              <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center p-1.5 shadow-xs transition-transform group-hover:scale-105 shrink-0">
                <Image
                  src="/brand-mark.png"
                  alt="Lextech Mark"
                  width={28}
                  height={28}
                  className="w-full h-full object-contain brightness-0 invert"
                  priority
                />
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="font-bold text-slate-900 text-sm tracking-tight leading-tight truncate">
                    Lextech Solutions
                  </span>
                  <span className="text-[9px] font-semibold text-blue-700 bg-blue-50 border border-blue-200/80 px-1.5 py-0.5 rounded hidden sm:inline-block shrink-0">
                    Discovery
                  </span>
                </div>
                <span className="text-[10px] text-slate-500 font-medium truncate sm:whitespace-normal">
                  Technology that works. Partners you can trust.
                </span>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href={`https://wa.me/${cleanWhatsappNumber}?text=Hi%20Lextech%2C%20I'm%20filling%20out%20the%20project%20discovery%20form%20and%20had%20a%20question.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 px-3 py-1.5 rounded-full transition-all shadow-xs whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-emerald-600/20 shrink-0" />
              <span>
                <span className="hidden sm:inline">Need help? </span>WhatsApp Us
              </span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Form Content with Wizard State Provider */}
      <main className="relative z-10 flex-1 flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <WizardProvider>{children}</WizardProvider>
      </main>

      {/* Branded Footer */}
      <footer className="relative z-10 border-t border-slate-200/80 bg-white/60 backdrop-blur-xs py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-slate-900 p-1 flex items-center justify-center">
              <Image
                src="/brand-mark.png"
                alt="Lextech"
                width={16}
                height={16}
                className="w-full h-full object-contain brightness-0 invert"
              />
            </div>
            <span>© 2026 Lextech Solutions. Technology that works. Partners you can trust.</span>
          </div>

          <div className="flex items-center gap-4 text-slate-500">
            <a href="mailto:info@lextechgh.com" className="hover:text-slate-900 inline-flex items-center gap-1 transition-colors">
              <Mail className="w-3.5 h-3.5" /> info@lextechgh.com
            </a>
            <span>·</span>
            <span>Accra, Ghana</span>
            <span>·</span>
            <Link href="/admin" className="hover:text-slate-900 inline-flex items-center gap-1 transition-colors font-medium">
              <ShieldCheck className="w-3.5 h-3.5" /> Team Portal
            </Link>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick Action */}
      <div className="fixed bottom-6 right-6 z-40">
        <a
          href={`https://wa.me/${cleanWhatsappNumber}?text=Hi%20Lextech%2C%20I'm%20using%20the%20discovery%20portal%20and%20would%20like%20assistance.`}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-full shadow-lg shadow-emerald-600/30 hover:shadow-xl hover:scale-105 transition-all duration-300"
          aria-label="Direct WhatsApp Consultation"
        >
          <MessageCircle className="w-5 h-5 fill-white/20" />
          <span className="text-xs font-semibold max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300">
            Chat on WhatsApp
          </span>
        </a>
      </div>
    </div>
  );
}
