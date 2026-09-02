export type PrimaryGoal = "brochure" | "ecommerce" | "saas" | "mobile" | "internal" | "integration";

export type WizardData = {
  // Step 1: Business Info
  businessDescription: string;
  customerType: string;
  discoveryChannels: string[];

  // Step 2: Goal (Multiple Goals Supported)
  goals: PrimaryGoal[];
  primaryGoal: PrimaryGoal | string;
  
  // Step 3A: Brochure / Website
  logoReady: string;
  pageCount: string;
  needsBlog: string;
  formType: string;
  contentReady: string;

  // Step 3B: Ecommerce
  productTypes: string[];
  productCount: string;
  paymentMethods: string[];
  needsDelivery: string;
  needsInventory: string;
  productPhotos: string;

  // Step 3C: SaaS / Web App
  userAccounts: string;
  paymentModel: string;
  coreAction: string;
  needsAdmin: string;
  platform: string;

  // Step 3D: Internal Tool & Automation
  currentTools: string[];
  teamSize: string;
  painfulTask: string;
  needsIntegration: string;
  integrationDetails: string;

  // Step 3E: Mobile App (iOS / Android)
  mobilePlatform: string;
  needsPushNotifications: string;
  needsOfflineMode: string;

  // Step 3F: API & Integrations
  externalServices: string[];
  apiRequirements: string;

  // Step 4: Branding
  hasLogo: string;
  logoUrl?: string;
  logoFileName?: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  stylePreference: string;
  referenceUrls: string[];
  dislikeUrls: string[];

  // Step 5: Constraints
  targetDate: string;
  dateFlexible: boolean;
  budgetBand: string;
  additionalNotes: string;

  // Step 6: Contact
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  preferredContact: string;
  location: string;
  socialTag: string;
};

export const initialWizardData: WizardData = {
  businessDescription: "",
  customerType: "",
  discoveryChannels: [],
  goals: [],
  primaryGoal: "",
  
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

  mobilePlatform: "",
  needsPushNotifications: "",
  needsOfflineMode: "",

  externalServices: [],
  apiRequirements: "",

  hasLogo: "",
  logoUrl: "",
  logoFileName: "",
  primaryColor: "#000000",
  secondaryColor: "",
  accentColor: "",
  stylePreference: "",
  referenceUrls: ["", "", ""],
  dislikeUrls: ["", ""],

  targetDate: "",
  dateFlexible: false,
  budgetBand: "",
  additionalNotes: "",

  fullName: "",
  businessName: "",
  email: "",
  phone: "",
  preferredContact: "",
  location: "",
  socialTag: "",
};

