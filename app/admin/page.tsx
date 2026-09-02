"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { 
  Lock, 
  Search, 
  Download, 
  MessageCircle, 
  Mail, 
  Eye, 
  X, 
  RefreshCw, 
  Building, 
  Globe, 
  ShoppingCart, 
  LayoutDashboard,
  Smartphone, 
  Blocks, 
  Plug,
  Calendar, 
  LogOut,
  Sparkles
} from "lucide-react";
import { toast } from "sonner";
import { generateProjectBriefPdf } from "@/lib/pdf";
import { WizardData, PrimaryGoal } from "@/types/submission";

interface Submission {
  id: string;
  created_at: string;
  full_name: string;
  email: string;
  business_name: string;
  primary_goal: string;
  budget_band: string;
  target_date: string;
  raw_data: WizardData;
}

export default function AdminPage() {
  const [secret, setSecret] = useState<string>("");
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedGoal, setSelectedGoal] = useState<string>("all");
  const [activeSubmission, setActiveSubmission] = useState<Submission | null>(null);

  const fetchSubmissions = useCallback(async (tokenToUse: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/submissions?secret=${encodeURIComponent(tokenToUse)}`);
      const data = await res.json();

      if (!res.ok) {
        if (res.status === 401) {
          throw new Error("Wrong Password.");
        }
        throw new Error(data.error || "Wrong Password.");
      }

      setSubmissions(data.enquiries || []);
      setIsAuthenticated(true);
      sessionStorage.setItem("lextech_admin_secret", tokenToUse);
      toast.success("Submissions loaded successfully");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Wrong Password.";
      console.error("Admin fetch error:", err);
      toast.error(message);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  }, []);

  // Check saved secret on mount
  useEffect(() => {
    queueMicrotask(() => {
      const savedSecret = sessionStorage.getItem("lextech_admin_secret");
      if (savedSecret) {
        setSecret(savedSecret);
        fetchSubmissions(savedSecret);
      }
    });
  }, [fetchSubmissions]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!secret.trim()) {
      toast.error("Please enter your password");
      return;
    }
    fetchSubmissions(secret.trim());
  };

  const handleLogout = () => {
    sessionStorage.removeItem("lextech_admin_secret");
    setIsAuthenticated(false);
    setSecret("");
    setSubmissions([]);
    toast.info("Logged out of Team Portal");
  };

  const getRefNumber = (sub: Submission) => {
    return `LEX-2026-${sub.id.slice(0, 8).toUpperCase()}`;
  };

  const handleDownloadPdf = (sub: Submission) => {
    try {
      const ref = getRefNumber(sub);
      generateProjectBriefPdf(sub.raw_data || {
        fullName: sub.full_name,
        businessName: sub.business_name,
        email: sub.email,
        phone: "",
        preferredContact: "Email",
        location: "",
        socialTag: "",
        businessDescription: "",
        customerType: "",
        discoveryChannels: [],
        primaryGoal: sub.primary_goal as PrimaryGoal,
        logoReady: "",
        pageCount: "",
        needsBlog: "",
        formType: "",
        contentReady: "",
        productTypes: [],
        productCount: "",
        paymentMethods: [],
        needsDelivery: "",
        needsInventory: "",
        productPhotos: "",
        userAccounts: "",
        paymentModel: "",
        coreAction: "",
        needsAdmin: "",
        platform: "",
        currentTools: [],
        teamSize: "",
        painfulTask: "",
        needsIntegration: "",
        integrationDetails: "",
        hasLogo: "",
        primaryColor: "#000000",
        secondaryColor: "",
        accentColor: "",
        stylePreference: "",
        referenceUrls: [],
        dislikeUrls: [],
        targetDate: sub.target_date,
        dateFlexible: sub.target_date === "Flexible",
        budgetBand: sub.budget_band,
        additionalNotes: ""
      }, ref, sub.created_at);
      toast.success(`Downloaded PDF for ${sub.business_name || sub.full_name}`);
    } catch (err: unknown) {
      console.error("PDF generation error:", err);
      toast.error("Could not generate PDF");
    }
  };

  const filteredSubmissions = submissions.filter((sub) => {
    const query = searchQuery.toLowerCase();
    const matchesQuery = 
      (sub.full_name && sub.full_name.toLowerCase().includes(query)) ||
      (sub.business_name && sub.business_name.toLowerCase().includes(query)) ||
      (sub.email && sub.email.toLowerCase().includes(query)) ||
      getRefNumber(sub).toLowerCase().includes(query);

    const subGoals = Array.isArray(sub.raw_data?.goals) && sub.raw_data.goals.length > 0 
      ? sub.raw_data.goals 
      : [sub.primary_goal];

    const matchesGoal = selectedGoal === "all" || subGoals.includes(selectedGoal as PrimaryGoal) || sub.primary_goal === selectedGoal;

    return matchesQuery && matchesGoal;
  });

  const getGoalIcon = (goal: string) => {
    switch (goal) {
      case "brochure":
        return <Globe className="w-3.5 h-3.5 text-blue-600" />;
      case "ecommerce":
        return <ShoppingCart className="w-3.5 h-3.5 text-emerald-600" />;
      case "saas":
        return <LayoutDashboard className="w-3.5 h-3.5 text-indigo-600" />;
      case "mobile":
        return <Smartphone className="w-3.5 h-3.5 text-purple-600" />;
      case "internal":
        return <Blocks className="w-3.5 h-3.5 text-amber-600" />;
      case "integration":
        return <Plug className="w-3.5 h-3.5 text-teal-600" />;
      default:
        return <Sparkles className="w-3.5 h-3.5 text-slate-600" />;
    }
  };

  // 1. UNLOCK / LOGIN SCREEN
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-600/20 filter blur-[100px]" />
        <div className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-indigo-600/20 filter blur-[100px]" />

        <div className="max-w-md w-full relative z-10">
          <div className="text-center mb-6">
            <div className="mx-auto flex items-center justify-center mb-4">
              <div className="w-14 h-14 rounded-2xl bg-white p-2.5 flex items-center justify-center shadow-xl shadow-blue-500/10">
                <Image
                  src="/brand-mark.png"
                  alt="Lextech Mark"
                  width={40}
                  height={40}
                  className="w-full h-full object-contain"
                  priority
                />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Team Admin Portal</h1>
            <p className="text-sm text-slate-400 mt-1">Enter your admin password to view client inquiries</p>
          </div>

          <Card className="bg-slate-800/90 border-slate-700/80 p-6 rounded-2xl shadow-2xl backdrop-blur-xl">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-blue-400" /> Admin Password
                </label>
                <Input
                  type="password"
                  placeholder="Enter password..."
                  value={secret}
                  onChange={(e) => setSecret(e.target.value)}
                  className="bg-slate-900/80 border-slate-700 text-white placeholder:text-slate-500 focus:border-blue-500"
                  autoFocus
                />
              </div>

              <Button 
                type="submit" 
                disabled={loading} 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-xl shadow-lg shadow-blue-600/20"
              >
                {loading ? "Authenticating..." : "Unlock Portal"}
              </Button>
            </form>
          </Card>

          <div className="text-center mt-6">
            <Link 
              href="/" 
              className="text-xs text-slate-400 hover:text-white transition-colors"
            >
              ← Return to Client Discovery Portal
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 2. AUTHENTICATED DASHBOARD VIEW
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20">
      {/* Top Admin Navbar */}
      <header className="sticky top-0 z-40 bg-slate-900/90 border-b border-slate-800 backdrop-blur-xl px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white p-1.5 flex items-center justify-center">
              <Image
                src="/brand-mark.png"
                alt="Lextech Mark"
                width={28}
                height={28}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="font-bold text-sm text-white flex items-center gap-2">
                Lextech Admin Portal
                <span className="text-[10px] bg-blue-500/20 text-blue-400 border border-blue-500/30 px-2 py-0.5 rounded-full font-semibold">
                  Live Feed
                </span>
              </div>
              <div className="text-[11px] text-slate-400">
                {submissions.length} Total Client Inquiries Recorded
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              onClick={() => fetchSubmissions(secret)}
              disabled={loading}
              variant="outline"
              size="sm"
              className="border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white rounded-xl text-xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>
            <Button
              onClick={handleLogout}
              variant="ghost"
              size="sm"
              className="text-slate-400 hover:text-rose-400 hover:bg-rose-950/30 rounded-xl text-xs"
            >
              <LogOut className="w-3.5 h-3.5 mr-1.5" />
              Lock
            </Button>
          </div>
        </div>
      </header>

      {/* Main Admin Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 pt-8 space-y-6">
        {/* Controls Bar: Search & Filters */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              placeholder="Search by client, business, ref..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 text-xs rounded-xl border-slate-200 focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">Filter Goal:</span>
            {["all", "brochure", "ecommerce", "saas", "mobile", "internal", "integration"].map((goal) => (
              <button
                key={goal}
                onClick={() => setSelectedGoal(goal)}
                className={`text-xs px-3 py-1.5 rounded-full font-medium capitalize whitespace-nowrap transition-all ${
                  selectedGoal === goal
                    ? "bg-slate-900 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {goal === "brochure" ? "Website" : goal === "ecommerce" ? "E-commerce" : goal === "saas" ? "Web App" : goal === "mobile" ? "Mobile" : goal === "internal" ? "Internal" : goal === "integration" ? "Integrations" : "All"}
              </button>
            ))}
          </div>
        </div>

        {/* Submissions Table / Cards */}
        {filteredSubmissions.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500 space-y-2">
            <Building className="w-10 h-10 text-slate-300 mx-auto" />
            <div className="font-semibold text-slate-700">No submissions found</div>
            <p className="text-xs text-slate-400">
              {searchQuery || selectedGoal !== "all" ? "Try adjusting your search or filter." : "Client discovery submissions will appear here automatically."}
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50/80 border-b border-slate-200 text-slate-600 uppercase tracking-wider text-[10px] font-bold">
                  <tr>
                    <th className="py-3 px-4">Ref & Date</th>
                    <th className="py-3 px-4">Client & Business</th>
                    <th className="py-3 px-4">Project Goals</th>
                    <th className="py-3 px-4">Budget</th>
                    <th className="py-3 px-4">Timeline</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {filteredSubmissions.map((sub) => {
                    const ref = getRefNumber(sub);
                    const formattedDate = new Date(sub.created_at).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit"
                    });
                    const clientPhone = sub.raw_data?.phone || "";
                    const whatsappLink = `https://wa.me/${clientPhone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                      `Hello ${sub.full_name}, thank you for contacting Lextech Solutions regarding your project discovery (${ref}).`
                    )}`;

                    const displayGoals = Array.isArray(sub.raw_data?.goals) && sub.raw_data.goals.length > 0
                      ? sub.raw_data.goals
                      : [sub.primary_goal || "brochure"];

                    return (
                      <tr key={sub.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <div className="font-mono font-bold text-blue-600">{ref}</div>
                          <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                            <Calendar className="w-3 h-3" />
                            {formattedDate}
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="font-bold text-slate-900">{sub.full_name}</div>
                          <div className="text-slate-500 font-medium">{sub.business_name || "Startup / Individual"}</div>
                          <div className="text-[11px] text-slate-400 mt-0.5">{sub.email}</div>
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="flex flex-wrap gap-1 max-w-[220px]">
                            {displayGoals.map((g) => (
                              <span key={g} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 text-slate-800 font-semibold text-[10px] capitalize border border-slate-200">
                                {getGoalIcon(g)}
                                <span>{g === "brochure" ? "Website" : g === "ecommerce" ? "E-commerce" : g === "saas" ? "Web App" : g === "mobile" ? "Mobile" : g === "internal" ? "Internal" : "Integrations"}</span>
                              </span>
                            ))}
                          </div>
                        </td>

                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span className="font-semibold text-slate-800">{sub.budget_band || "Not set"}</span>
                        </td>

                        <td className="py-3.5 px-4 whitespace-nowrap text-slate-600">
                          {sub.target_date || "Flexible"}
                        </td>

                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => setActiveSubmission(sub)}
                              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                              title="View Full Submission"
                            >
                              <Eye className="w-4 h-4" />
                            </button>

                            <button
                              onClick={() => handleDownloadPdf(sub)}
                              className="p-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 transition-colors"
                              title="Download PDF Brief"
                            >
                              <Download className="w-4 h-4" />
                            </button>

                            {clientPhone && (
                              <a
                                href={whatsappLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-600 transition-colors"
                                title="Chat on WhatsApp"
                              >
                                <MessageCircle className="w-4 h-4" />
                              </a>
                            )}

                            <a
                              href={`mailto:${sub.email}?subject=Lextech Solutions - Project Discovery Inquiry [${ref}]`}
                              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                              title="Email Client"
                            >
                              <Mail className="w-4 h-4" />
                            </a>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* SUBMISSION DETAILS MODAL / DRAWER */}
      {activeSubmission && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 flex flex-col">
            {/* Modal Header */}
            <div className="bg-slate-900 text-white p-6 rounded-t-3xl flex items-center justify-between sticky top-0 z-10">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-blue-400">
                  {getRefNumber(activeSubmission)}
                </span>
                <h3 className="text-lg font-bold text-white">
                  {activeSubmission.business_name || activeSubmission.full_name}
                </h3>
                <span className="text-xs text-slate-400">
                  Submitted {new Date(activeSubmission.created_at).toLocaleString("en-GB")}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  onClick={() => handleDownloadPdf(activeSubmission)}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xs gap-1.5 rounded-xl"
                >
                  <Download className="w-3.5 h-3.5" /> PDF
                </Button>
                <button
                  onClick={() => setActiveSubmission(null)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 text-xs text-slate-700">
              {/* Client Profile */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-3">
                <div className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">1. Client & Contact</div>
                <div className="grid grid-cols-2 gap-2">
                  <div><span className="text-slate-500">Contact:</span> <strong className="text-slate-900">{activeSubmission.full_name}</strong></div>
                  <div><span className="text-slate-500">Business:</span> <strong className="text-slate-900">{activeSubmission.business_name || "N/A"}</strong></div>
                  <div><span className="text-slate-500">Email:</span> <a href={`mailto:${activeSubmission.email}`} className="text-blue-600 underline">{activeSubmission.email}</a></div>
                  <div><span className="text-slate-500">Phone:</span> <strong>{activeSubmission.raw_data?.phone || "N/A"}</strong></div>
                  <div><span className="text-slate-500">Location:</span> <strong>{activeSubmission.raw_data?.location || "N/A"}</strong></div>
                  <div><span className="text-slate-500">Preferred:</span> <strong>{activeSubmission.raw_data?.preferredContact || "N/A"}</strong></div>
                  {activeSubmission.raw_data?.socialTag && (
                    <div className="col-span-2"><span className="text-slate-500">Social:</span> <strong>{activeSubmission.raw_data.socialTag}</strong></div>
                  )}
                </div>
              </div>

              {/* Business Description */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-2">
                <div className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">2. Business Description</div>
                <p className="text-slate-800 leading-relaxed">{activeSubmission.raw_data?.businessDescription || "No description provided."}</p>
                <div className="pt-2 text-slate-500">
                  <strong>Audience:</strong> {activeSubmission.raw_data?.customerType} · <strong>Discovery:</strong> {activeSubmission.raw_data?.discoveryChannels?.join(", ")}
                </div>
              </div>

              {/* Technical Scope Breakdown */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">3. Technical Scope</div>
                  <div className="flex flex-wrap gap-1">
                    {((Array.isArray(activeSubmission.raw_data?.goals) && activeSubmission.raw_data.goals.length > 0) ? activeSubmission.raw_data.goals : [activeSubmission.primary_goal]).map((g) => (
                      <span key={g} className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold capitalize">
                        {g === "brochure" ? "Website" : g === "ecommerce" ? "E-commerce" : g === "saas" ? "Web App" : g === "mobile" ? "Mobile" : g === "internal" ? "Internal" : "Integrations"}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-slate-800">
                  {Object.entries(activeSubmission.raw_data || {}).map(([key, value]) => {
                    if (["fullName", "email", "businessName", "phone", "location", "socialTag", "preferredContact", "businessDescription", "customerType", "discoveryChannels", "targetDate", "dateFlexible", "budgetBand", "additionalNotes", "primaryColor", "secondaryColor", "accentColor", "referenceUrls", "dislikeUrls"].includes(key)) {
                      return null;
                    }
                    if (!value || (Array.isArray(value) && value.length === 0)) return null;
                    return (
                      <div key={key}>
                        <span className="text-slate-500 capitalize">{key.replace(/([A-Z])/g, " $1")}:</span>{" "}
                        <strong>{Array.isArray(value) ? value.join(", ") : String(value)}</strong>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Branding & Style */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-2">
                <div className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">4. Branding & Visual Style</div>
                <div className="grid grid-cols-2 gap-2">
                  <div><span className="text-slate-500">Style:</span> <strong>{activeSubmission.raw_data?.stylePreference || "Modern"}</strong></div>
                  <div><span className="text-slate-500">Logo:</span> <strong>{activeSubmission.raw_data?.hasLogo || "N/A"}</strong></div>
                  {activeSubmission.raw_data?.logoUrl && (
                    <div className="col-span-2 flex items-center gap-3 p-2 bg-white rounded-xl border border-slate-200">
                      <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200 p-1 flex items-center justify-center overflow-hidden shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={activeSubmission.raw_data.logoUrl} alt="Logo" className="max-w-full max-h-full object-contain" />
                      </div>
                      <div className="text-[11px] truncate">
                        <span className="font-bold text-slate-800 block truncate">{activeSubmission.raw_data.logoFileName || "Logo asset attached"}</span>
                        <a href={activeSubmission.raw_data.logoUrl} download={activeSubmission.raw_data.logoFileName || "logo"} className="text-blue-600 hover:underline">Download Logo Asset</a>
                      </div>
                    </div>
                  )}
                  <div className="col-span-2 flex items-center gap-3 pt-1">
                    <span className="text-slate-500">Colors:</span>
                    <div className="flex items-center gap-1.5 font-mono text-[11px]">
                      <span className="w-3.5 h-3.5 rounded-full border border-slate-300" style={{ backgroundColor: activeSubmission.raw_data?.primaryColor || "#000" }} />
                      <span>{activeSubmission.raw_data?.primaryColor || "#000000"}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Budget & Constraints */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-2">
                <div className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">5. Investment & Timeline</div>
                <div className="grid grid-cols-2 gap-2">
                  <div><span className="text-slate-500">Budget:</span> <strong className="text-slate-900">{activeSubmission.budget_band || "Not set"}</strong></div>
                  <div><span className="text-slate-500">Target Launch:</span> <strong>{activeSubmission.target_date || "Flexible"}</strong></div>
                </div>
                {activeSubmission.raw_data?.additionalNotes && (
                  <div className="pt-2">
                    <span className="text-slate-500 block mb-1">Additional Notes:</span>
                    <div className="p-2.5 bg-white rounded-xl border border-slate-200 text-slate-800">
                      {activeSubmission.raw_data.additionalNotes}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-100 rounded-b-3xl border-t border-slate-200 flex items-center justify-end gap-2">
              <Button variant="outline" size="sm" onClick={() => setActiveSubmission(null)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
