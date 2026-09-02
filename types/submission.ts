export type PrimaryGoal = "brochure" | "ecommerce" | "saas" | "internal";

export type WizardData = {
  // Step 1: Business Info
  businessDescription: string;
  customerType: string;
  discoveryChannels: string[];

  // Step 2: Goal
  primaryGoal: PrimaryGoal | "";
  
  // Step 3A: Brochure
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

  // Step 3C: SaaS
  userAccounts: string;
  paymentModel: string;
  coreAction: string;
  needsAdmin: string;
  platform: string;

  // Step 3D: Internal Tool
  currentTools: string[];
  teamSize: string;
  painfulTask: string;
  needsIntegration: string;
  integrationDetails: string;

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
