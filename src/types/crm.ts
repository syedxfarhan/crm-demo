export type LeadStage =
  | "New Lead"
  | "Contacted"
  | "Qualified"
  | "Properties Shared"
  | "Site Visit Scheduled"
  | "Negotiation"
  | "Token Paid"
  | "Closed Won"
  | "Closed Lost";

export type Priority = "High" | "Medium" | "Low";
export type Intent = "Rent" | "Buy";

export type Lead = {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  budget: number;
  preferredLocations: string[];
  propertyType: string;
  configuration: string;
  intent: Intent;
  moveInDate: string;
  source: string;
  assignedAgent: string;
  stage: LeadStage;
  priority: Priority;
  notes: string;
  pets: boolean;
  bachelor: boolean;
};

export type PropertyStatus = "Available" | "Visit Scheduled" | "Under Negotiation" | "Closed";

export type Property = {
  id: string;
  title: string;
  slug: string;
  locality: string;
  propertyType: string;
  configuration: string;
  balconies: number;
  furnishing: string;
  areaSqFt: number;
  floor: string;
  totalFloors: number;
  facing?: string;
  parking: string;
  rent: number;
  maintenance: string;
  deposit: number;
  ownerId: string;
  ownerName: string;
  ownerPhone: string;
  bachelorsAllowed: string;
  petsAllowed: string;
  serviceCharges: string;
  status: PropertyStatus;
  amenities: string[];
  dynamicMetadata: Record<string, string>;
  coverImage: string;
  gallery: string[];
  documents: string[];
};

export type Deal = {
  id: string;
  client: string;
  property: string;
  propertyId: string;
  intent: Intent;
  stage: "Negotiation" | "Token Paid" | "Agreement" | "Closed Won";
  negotiatedPrice: number;
  brokerage: number;
  brokerageReceived: number;
  agentCommission: number;
  tokenAmount: number;
  paymentStatus: "Pending" | "Partially Paid" | "Received";
  closeDate: string;
  agent: string;
};

export type Owner = {
  id: string;
  name: string;
  phone: string;
  email: string;
  location: string;
  propertiesOwned: string[];
  agreements: { name: string; status: "Signed" | "Pending" | "Renewal Due"; date: string }[];
  notes: string;
};

export type CrmDocument = {
  id: string;
  name: string;
  category: "Agreement" | "KYC Document" | "Property Paper" | "Invoice" | "Receipt";
  owner: string;
  property: string;
  status: "Verified" | "Pending" | "Action Required";
  date: string;
  size: string;
};

export type CommunicationChannel = "Calls" | "Emails" | "WhatsApp" | "Internal Notes";

export type CommunicationLog = {
  id: string;
  channel: CommunicationChannel;
  subject: string;
  participant: string;
  property: string;
  agent: string;
  time: string;
  sentiment: "Positive" | "Neutral" | "Needs Attention";
  body: string;
};

export type BroadcastStatus = "Draft" | "Scheduled" | "Sending" | "Delivered";

export type BroadcastTemplate = {
  id: string;
  name: string;
  category: "Property" | "Visit" | "Payment" | "Owner";
  body: string;
};

export type BroadcastCampaign = {
  id: string;
  name: string;
  audience: string;
  templateId: string;
  scheduledFor: string;
  status: BroadcastStatus;
  delivered: number;
  failed: number;
  replyRate: number;
};

export type ServiceTicketStatus = "Open" | "Assigned" | "In Progress" | "Completed" | "Closed";
export type ServiceTicketType = "Cleaning" | "Painting" | "Electrical" | "Plumbing" | "Utility Setup";

export type ServiceTicket = {
  id: string;
  title: string;
  type: ServiceTicketType;
  property: string;
  tenant: string;
  owner: string;
  status: ServiceTicketStatus;
  priority: Priority;
  vendor: string;
  dueDate: string;
  notes: string;
};

export type CrmUserRole = "Super Admin" | "Admin" | "Agent" | "Finance";
export type CrmUserStatus = "Active" | "Invited" | "Suspended";

export type CrmUser = {
  id: string;
  name: string;
  email: string;
  role: CrmUserRole;
  status: CrmUserStatus;
  team: string;
  lastActive: string;
  permissions: string[];
};

export type AutomationWorkflow = {
  id: string;
  name: string;
  trigger: string;
  action: string;
  owner: string;
  enabled: boolean;
};
