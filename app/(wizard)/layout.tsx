import { WizardProvider } from "@/components/wizard/WizardContext";

export default function WizardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-50 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[40%] -left-[20%] w-[70%] h-[70%] rounded-full bg-blue-400/20 mix-blend-multiply filter blur-[100px] animate-pulse duration-10000" />
        <div className="absolute top-[20%] -right-[20%] w-[60%] h-[60%] rounded-full bg-purple-400/20 mix-blend-multiply filter blur-[100px] animate-pulse duration-10000 delay-1000" />
        <div className="absolute -bottom-[40%] left-[10%] w-[70%] h-[70%] rounded-full bg-teal-400/20 mix-blend-multiply filter blur-[100px] animate-pulse duration-10000 delay-2000" />
      </div>

      <div className="max-w-3xl w-full relative z-10">
        <WizardProvider>
          {children}
        </WizardProvider>
      </div>
    </div>
  );
}
