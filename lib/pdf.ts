import { jsPDF } from "jspdf";
import { WizardData } from "@/types/submission";

export function generateProjectBriefPdf(data: WizardData, referenceNumber: string, dateStr?: string) {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  const primaryColor = [15, 23, 42]; // Slate 900 #0f172a
  const accentColor = [37, 99, 235]; // Blue 600 #2563eb
  const textDark = [30, 41, 59]; // Slate 800
  const textMuted = [100, 116, 139]; // Slate 500
  const lightBg = [248, 250, 252]; // Slate 50
  const borderColor = [226, 232, 240]; // Slate 200

  // Helper to check page bounds and auto add page if needed
  const checkPageBreak = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - 20) {
      doc.addPage();
      y = 16;
      drawHeaderSmall();
    }
  };

  const drawHeaderSmall = () => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text("LEXTECH SOLUTIONS", margin, y);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
    doc.text(`Project Brief: ${referenceNumber}`, pageWidth - margin, y, { align: "right" });
    y += 4;
    doc.setDrawColor(borderColor[0], borderColor[1], borderColor[2]);
    doc.setLineWidth(0.3);
    doc.line(margin, y, pageWidth - margin, y);
    y += 6;
  };

  // 1. TOP HEADER BANNER
  doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.roundedRect(margin, y, contentWidth, 30, 2.5, 2.5, "F");

  // Logo / Brand text
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("LEXTECH SOLUTIONS", margin + 6, y + 10);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(190, 205, 230);
  doc.text("Technology Partner · Ghana & West Africa", margin + 6, y + 15);
  doc.text("Accra, Ghana · info@lextechgh.com · +233 53 554 8343", margin + 6, y + 20);

  // Reference & Date Box on the right
  doc.setFillColor(30, 41, 59);
  doc.roundedRect(pageWidth - margin - 58, y + 4, 52, 22, 2, 2, "F");
  doc.setTextColor(148, 163, 184);
  doc.setFontSize(7.5);
  doc.text("REFERENCE NUMBER", pageWidth - margin - 54, y + 9);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(255, 255, 255);
  doc.text(referenceNumber || "LEX-2026-INQ", pageWidth - margin - 54, y + 15);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(148, 163, 184);
  const formattedDate = dateStr ? new Date(dateStr).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  doc.text(`Date: ${formattedDate}`, pageWidth - margin - 54, y + 21);

  y += 36;

  // Title
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text("Client Discovery Brief & Scope Specification", margin, y);
  y += 6;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
  doc.text("Confidential project intake summary generated via the Lextech Client Discovery Portal.", margin, y);
  y += 7;

  // Helper to render section title
  const renderSectionHeader = (title: string, iconNumber: string) => {
    checkPageBreak(12);
    doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
    doc.roundedRect(margin, y, contentWidth, 7, 1.5, 1.5, "F");

    doc.setFillColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.roundedRect(margin + 1.5, y + 1.2, 4.5, 4.5, 1, 1, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.text(iconNumber, margin + 2.7, y + 4.5);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text(title.toUpperCase(), margin + 8, y + 5);

    y += 10;
  };

  // Helper to render label-value pair
  const renderField = (label: string, value: string | undefined | null, widthPercent: number = 100) => {
    const valText = value && value.trim().length > 0 ? value : "Not specified";
    const availableW = (contentWidth * widthPercent) / 100 - 4;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
    doc.text(label, margin, y);
    y += 3.5;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);

    const splitText = doc.splitTextToSize(valText, availableW);
    doc.text(splitText, margin, y);
    y += splitText.length * 4.2 + 2;
  };

  // Helper for 2-column key values
  const renderTwoColumns = (col1: { label: string; value: string }, col2: { label: string; value: string }) => {
    checkPageBreak(14);
    const colWidth = contentWidth / 2 - 2;
    const currentY = y;

    // Col 1
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
    doc.text(col1.label, margin, currentY);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    const split1 = doc.splitTextToSize(col1.value || "Not specified", colWidth);
    doc.text(split1, margin, currentY + 3.5);

    // Col 2
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
    doc.text(col2.label, margin + colWidth + 4, currentY);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    const split2 = doc.splitTextToSize(col2.value || "Not specified", colWidth);
    doc.text(split2, margin + colWidth + 4, currentY + 3.5);

    const maxHeight = Math.max(split1.length, split2.length) * 4.2 + 6;
    y = currentY + maxHeight;
  };

  // SECTION 1: CLIENT & BUSINESS INFORMATION
  renderSectionHeader("1. Client & Organization Profile", "1");
  renderTwoColumns(
    { label: "Client Contact Name", value: data.fullName },
    { label: "Business / Organization Name", value: data.businessName || "Individual / Startup" }
  );
  renderTwoColumns(
    { label: "Email Address", value: data.email },
    { label: "Phone & WhatsApp", value: data.phone }
  );
  renderTwoColumns(
    { label: "Location", value: data.location || "Ghana" },
    { label: "Preferred Communication Method", value: data.preferredContact || "WhatsApp" }
  );
  if (data.socialTag) {
    renderField("Social Media / Website Handle", data.socialTag);
  }

  // SECTION 2: BUSINESS CONTEXT
  renderSectionHeader("2. Business Overview & Audience", "2");
  renderField("What the business does", data.businessDescription);
  renderTwoColumns(
    { label: "Target Customer Audience", value: data.customerType || "Individuals & Businesses" },
    { label: "Current Discovery Channels", value: data.discoveryChannels?.join(", ") || "None specified" }
  );

  // SECTION 3: PROJECT SCOPE & OBJECTIVES
  renderSectionHeader("3. Project Objectives & Technical Scope", "3");
  const activeGoals = Array.isArray(data.goals) && data.goals.length > 0
    ? data.goals
    : (data.primaryGoal ? [data.primaryGoal] : ["brochure"]);

  const goalLabels: Record<string, string> = {
    brochure: "Web Presence / Company Website (Get Found Online)",
    ecommerce: "E-commerce Store (Online Sales & Checkout)",
    saas: "Digital Product / SaaS Platform (Web App)",
    mobile: "Mobile Application (iOS & Android)",
    internal: "Internal Business Tool & Workflow Automation",
    integration: "API Integrations & Payment Gateways",
  };

  const formattedGoalNames = activeGoals.map(g => goalLabels[g] || g).join("\n• ");
  renderField("Selected Project Objectives", `• ${formattedGoalNames}`);

  // Goal Specific Requirements for each selected goal
  if (activeGoals.includes("brochure")) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.text("WEBSITE SCOPE:", margin, y);
    y += 4.5;

    renderTwoColumns(
      { label: "Estimated Page Scope", value: data.pageCount || "Standard 5-page site" },
      { label: "Content Readiness", value: data.contentReady || "In progress" }
    );
    renderTwoColumns(
      { label: "Contact / Booking Form Needed", value: data.formType || "Standard contact" },
      { label: "Blog / Articles Section", value: data.needsBlog || "No" }
    );
  }

  if (activeGoals.includes("ecommerce")) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.text("E-COMMERCE SCOPE:", margin, y);
    y += 4.5;

    renderTwoColumns(
      { label: "Product Types", value: data.productTypes?.join(", ") || "Physical products" },
      { label: "Estimated Product Catalog Size", value: data.productCount || "1 - 50 items" }
    );
    renderTwoColumns(
      { label: "Accepted Payment Methods", value: data.paymentMethods?.join(", ") || "Mobile Money & Cards" },
      { label: "Inventory Management Required", value: data.needsInventory || "Standard" }
    );
    renderTwoColumns(
      { label: "Delivery & Shipping Logistics", value: data.needsDelivery || "Local delivery" },
      { label: "Product Photography Status", value: data.productPhotos || "Ready" }
    );
  }

  if (activeGoals.includes("saas")) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.text("SAAS / WEB APP SCOPE:", margin, y);
    y += 4.5;

    renderTwoColumns(
      { label: "User Accounts & Authentication", value: data.userAccounts || "Yes" },
      { label: "Monetization / Payment Model", value: data.paymentModel || "Subscription" }
    );
    renderTwoColumns(
      { label: "Target Platform", value: data.platform || "Web Responsive" },
      { label: "Admin Management Dashboard", value: data.needsAdmin || "Yes" }
    );
    if (data.coreAction) {
      renderField("Core User Action / Main Functionality", data.coreAction);
    }
  }

  if (activeGoals.includes("mobile")) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.text("MOBILE APPLICATION SCOPE:", margin, y);
    y += 4.5;

    renderTwoColumns(
      { label: "Target Mobile Platforms", value: data.mobilePlatform || "Cross-platform (iOS & Android)" },
      { label: "Push Notification System", value: data.needsPushNotifications || "Yes" }
    );
    renderField("Offline Capability Requirement", data.needsOfflineMode || "Standard caching");
  }

  if (activeGoals.includes("internal")) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.text("INTERNAL TOOL & AUTOMATION SCOPE:", margin, y);
    y += 4.5;

    renderTwoColumns(
      { label: "Team / User Size", value: data.teamSize || "1 - 10 users" },
      { label: "Current Tools in Use", value: data.currentTools?.join(", ") || "Spreadsheets / Manual" }
    );
    if (data.painfulTask) {
      renderField("Primary Operational Bottleneck / Pain Point", data.painfulTask);
    }
    if (data.needsIntegration && data.needsIntegration !== "No") {
      renderField("Third-party Integrations Needed", `${data.needsIntegration}: ${data.integrationDetails || "To be discussed"}`);
    }
  }

  if (activeGoals.includes("integration")) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.text("API & INTEGRATIONS SCOPE:", margin, y);
    y += 4.5;

    renderField("Selected External Services", data.externalServices?.join(", ") || "Payment gateways, WhatsApp API");
    if (data.apiRequirements) {
      renderField("Workflow & Integration Requirements", data.apiRequirements);
    }
  }

  // SECTION 4: BRANDING & DESIGN PREFERENCES
  renderSectionHeader("4. Brand Identity & Visual Aesthetic", "4");
  const logoValue = data.logoFileName 
    ? `${data.hasLogo} (Attached: ${data.logoFileName})` 
    : (data.hasLogo || "Need assistance");
  renderTwoColumns(
    { label: "Logo & Brand Assets", value: logoValue },
    { label: "Visual Style Aesthetic", value: data.stylePreference || "Clean and Modern" }
  );

  const colorsList = [
    data.primaryColor ? `Primary: ${data.primaryColor}` : null,
    data.secondaryColor ? `Secondary: ${data.secondaryColor}` : null,
    data.accentColor ? `Accent: ${data.accentColor}` : null,
  ].filter(Boolean).join("  |  ");
  renderField("Brand Color Palette", colorsList || "To be determined during design");

  const validRefs = data.referenceUrls?.filter(u => u && u.trim().length > 0) || [];
  if (validRefs.length > 0) {
    renderField("Reference Websites (Inspiration)", validRefs.join("\n"));
  }

  // SECTION 5: BUDGET & TIMELINE CONSTRAINTS
  renderSectionHeader("5. Investment, Timeline & Next Steps", "5");
  renderTwoColumns(
    { label: "Target Completion Date", value: data.dateFlexible ? "Flexible (No fixed deadline)" : data.targetDate || "Flexible" },
    { label: "Allocated Budget Band", value: data.budgetBand || "To be discussed" }
  );

  if (data.additionalNotes && data.additionalNotes.trim().length > 0) {
    renderField("Additional Notes & Requirements", data.additionalNotes);
  }

  // NEXT STEPS BOX
  checkPageBreak(25);
  doc.setFillColor(241, 245, 249);
  doc.roundedRect(margin, y, contentWidth, 20, 2, 2, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text("NEXT STEPS WITH LEXTECH SOLUTIONS", margin + 4, y + 5);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.text("1. Technical review of this brief by Lextech engineering team (within 24 hours).", margin + 4, y + 9.5);
  doc.text("2. Discovery conversation to confirm architectural approach, exact timeline, and milestone deliverables.", margin + 4, y + 13.5);
  doc.text("3. Delivery of tailored Scope of Work (SOW) & formal project proposal.", margin + 4, y + 17.5);

  y += 26;

  // FOOTER ON ALL PAGES
  const totalPages = doc.internal.pages.length - 1;
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
    doc.setDrawColor(borderColor[0], borderColor[1], borderColor[2]);
    doc.setLineWidth(0.2);
    doc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);

    doc.text("Lextech Solutions | Technology that works. Partners you can trust.", margin, pageHeight - 8);
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - margin, pageHeight - 8, { align: "right" });
  }

  // Save the PDF
  const safeBusinessName = (data.businessName || data.fullName || "Client").replace(/[^a-zA-Z0-9_-]/g, "_");
  const fileName = `Lextech_Project_Brief_${referenceNumber || safeBusinessName}.pdf`;
  doc.save(fileName);
}
