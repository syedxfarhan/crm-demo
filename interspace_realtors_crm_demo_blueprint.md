# Interspace Realtors CRM – Product Requirements Document (PRD)

**Version:** 1.0  
**Prepared For:** Interspace Realtors  
**Product Type:** Internal CRM Demo  
**Platform:** Responsive Web Application  
**Primary Users:** Super Admin, Admin, Agent, Finance  
**Business Focus:** 70% Rentals, 30% Property Sales

---

# 1. Product Overview

Interspace Realtors is a premium real estate consultancy based in Bengaluru specializing in residential rentals and property sales.

This CRM is designed to centralize:
- Lead management
- Property inventory
- Deal tracking
- Commission management
- Owner management
- Post-sales services
- WhatsApp communication
- Reporting and analytics

The demo should present a polished, enterprise-grade experience that reflects the premium nature of the brand.

---

# 2. Product Goals

## Business Goals
- Reduce lead response time
- Improve property matching efficiency
- Increase agent productivity
- Track commissions and revenue accurately
- Standardize post-sales service workflows
- Enable WhatsApp-based outreach at scale

## Demo Goals
- Impress stakeholders visually
- Showcase practical operational workflows
- Demonstrate scalability
- Highlight premium UI/UX and automation potential

---

# 3. Success Metrics

- Lead conversion rate
- Average response time
- Site visits booked
- Closed deals
- Brokerage revenue
- Agent productivity
- Broadcast delivery rate

---

# 4. User Roles & Permissions

## Super Admin
Full access to all modules and system settings.

## Admin
Manages listings, owners, leads, and day-to-day operations.

## Agent
Handles assigned leads, follow-ups, site visits, and deal progression.

## Finance
Tracks brokerage, commissions, invoices, and payment status.

## Optional Future Roles
- Marketing
- Customer Support
- Vendor Coordinator

---

# 5. Core Modules

1. Dashboard
2. Lead Management
3. Property Inventory
4. Client-Property Matching
5. Deal Management
6. Post-Sales Services
7. Owner Management
8. Commission & Revenue Tracking
9. Document Management
10. Communication Center
11. Automation Workflows
12. WhatsApp Broadcast Center
13. User & Role Management
14. Settings

---

# 6. Detailed Functional Requirements

## 6.1 Dashboard

### Features
- KPI cards
- Lead funnel chart
- Revenue trend chart
- Agent leaderboard
- Recent activities
- Upcoming follow-ups

### KPIs
- New leads
- Qualified leads
- Active properties
- Deals closed
- Monthly revenue
- Pending commissions

---

## 6.2 Lead Management

### Lead Fields
- Full name
- Phone
- Email
- Budget
- Preferred locations
- Property type
- Rent/Buy
- Move-in date
- Lead source
- Assigned agent
- Stage
- Priority
- Notes

### Pipeline Stages
- New Lead
- Contacted
- Qualified
- Properties Shared
- Site Visit Scheduled
- Negotiation
- Token Paid
- Closed Won
- Closed Lost

### Views
- Table view
- Kanban view
- Detailed profile drawer

---

## 6.3 Property Inventory

### Fields
- Title
- Locality
- Property type
- BHK
- Area
- Rent/Sale price
- Deposit
- Furnishing
- Amenities
- Availability status
- Owner
- Media gallery

### Views
- Grid view
- Table view
- Map view (future)

---

## 6.4 Client-Property Matching

### Functionality
- Select lead
- Auto-filter matching properties
- Rank matches
- One-click WhatsApp sharing

---

## 6.5 Deal Management

### Fields
- Client
- Property
- Negotiated price
- Brokerage
- Token amount
- Payment status
- Close date

---

## 6.6 Post-Sales Services

### Services
- Deep cleaning
- Painting
- Electrical work
- Plumbing
- Utility setup

### Ticket Status
- Open
- Assigned
- In Progress
- Completed
- Closed

---

## 6.7 Owner Management

### Fields
- Owner name
- Contact details
- Properties owned
- Agreements
- Notes

---

## 6.8 Commission & Revenue Tracking

### Metrics
- Brokerage due
- Brokerage received
- Agent commission
- Outstanding amount

---

## 6.9 Document Management

### Supported Documents
- Agreements
- KYC documents
- Property papers
- Invoices
- Receipts

---

## 6.10 Communication Center

### Channels
- Calls
- Emails
- WhatsApp
- Internal notes

---

## 6.11 Automation Workflows

### Examples
- Auto-assign leads
- Reminder for overdue follow-ups
- Invoice generation after closure
- Create support ticket after deal closure

---

## 6.12 WhatsApp Broadcast Center

### Features
- Audience selection
- Template selection
- Variable personalization
- Scheduling
- Delivery status

### Target Audiences
- All leads
- Qualified leads
- Owners
- Closed clients
- Custom segments

---

## 6.13 User & Role Management

### Features
- Invite users
- Assign roles
- Activate/deactivate accounts
- Permission controls

---

# 7. UI/UX Design Requirements

## Design Philosophy
The interface should communicate:
- Trust
- Luxury
- Professionalism
- Clarity
- Speed

Think of the visual style as a blend between:
- Premium real estate branding
- Modern SaaS dashboards
- Minimal executive interfaces

---

## Color Palette

### Primary Colors
- **Midnight Navy:** `#0F172A`
- **Royal Blue:** `#2563EB`
- **Emerald Green:** `#10B981`

### Accent Colors
- **Gold:** `#D4AF37`
- **Amber Warning:** `#F59E0B`
- **Red Alert:** `#EF4444`

### Neutral Colors
- **Background:** `#F8FAFC`
- **Card:** `#FFFFFF`
- **Border:** `#E2E8F0`
- **Text Primary:** `#0F172A`
- **Text Secondary:** `#64748B`

---

## Typography

### Font Family
- Inter

### Hierarchy
- Page Title: 30–36px, bold
- Section Title: 20–24px, semibold
- Body Text: 14–16px
- Labels: 12–14px

---

## Layout Principles

- Fixed left sidebar
- Sticky top header
- Responsive content area
- 8px spacing system
- Card-based layouts
- Consistent rounded corners (`16px`)
- Soft shadows

---

## Responsive Design Requirements

The application must be fully responsive and support:
- 320px mobile screens
- Tablets
- Laptops
- Large desktop monitors
- 4K displays

### Breakpoints
- Mobile: 320–767px
- Tablet: 768–1023px
- Desktop: 1024–1439px
- Large Desktop: 1440px+

### Responsive Behavior
- Sidebar collapses to icon rail
- Tables become stacked cards on mobile
- Filters move into slide-over panels
- KPI cards wrap fluidly

---

## UX Requirements

### Performance
- Fast page transitions
- Skeleton loaders
- Optimistic updates

### Usability
- Global search
- Smart filters
- Bulk actions
- Keyboard shortcuts
- Toast notifications

### Accessibility
- WCAG-compliant contrast
- Keyboard navigation
- Screen reader support

---

# 8. Navigation Structure

- Dashboard
- Leads
- Properties
- Matching
- Deals
- Owners
- Services
- Documents
- Communication
- Broadcasts
- Reports
- Users
- Settings

---

# 9. Technical Requirements

## Frontend
- Next.js 15
- TypeScript
- Tailwind CSS 4
- shadcn/ui
- Framer Motion

## Backend
- Node.js
- PostgreSQL
- Prisma ORM

## Authentication
- Clerk or Auth.js

## File Storage
- Cloudinary

## Messaging
- WhatsApp Business API

## Hosting
- Vercel

---

# 10. Non-Functional Requirements

- Secure authentication
- Role-based authorization
- Audit logging
- File upload support
- Scalable architecture
- Mobile responsiveness
- Fast load times

---

# 11. Demo Data Requirements

## Demo Dataset Volume
- 500 leads
- 200 properties
- 80 owners
- 50 deals
- 25 support tickets
- 10 users

## Suggested Localities
- Whitefield
- HSR Layout
- Sarjapur Road
- Koramangala
- Indiranagar
- Electronic City

## Real Property Records for Seed Data

The following two real listings should be used as the base property schema examples and seed records.

### Property 1: Embassy Meadows

| Field | Value |
|------|------|
| Project | Embassy Meadows |
| Location | Koramangala |
| Configuration | 3 BHK |
| Balconies | 2 |
| Furnishing Status | Semi Furnished |
| Built-up Area | 2,000 sq ft |
| Floor | 7th Floor |
| Total Floors | 7 |
| Parking | 1 Covered |
| Rent | ₹90,000 |
| Maintenance | Additional |
| Owner Name | Atul |
| Owner Phone | 9845393515 |
| Bachelors Allowed | No |
| Pets Allowed | No |
| Service Charges | No |

### Property 2: Anaa Signature

| Field | Value |
|------|------|
| Project | Anaa Signature |
| Location | Koramangala |
| Configuration | 3 BHK |
| Balconies | 1 |
| Furnishing Status | Semi Furnished |
| Built-up Area | 1,850 sq ft |
| Floor | 3rd Floor |
| Total Floors | 12 |
| Facing | North-East |
| Parking | 1 Covered |
| Rent | ₹1,20,000 |
| Maintenance | ₹9,000 |
| Bachelors Allowed | Yes |
| Pets Allowed | Depends on Breed |
| Service Charges | No |

## Property Media Requirements

Each property record must support:
- Cover image
- Gallery images
- Videos (optional)
- Floor plans (optional)
- Property documents

The UI should display a thumbnail gallery and image lightbox.

## Dynamic Property Fields

The property creation form must be flexible so new fields can be added later without redesigning the database or UI. Suggested architecture:
- Core structured fields (price, BHK, locality, etc.)
- Additional metadata stored as key-value pairs

This ensures that if a future listing includes fields such as:
- Clubhouse access
- Power backup
- Security deposit
- View type
- Available from

those can be added immediately.

## Property Creation Form Sections

1. Basic Information
2. Location Details
3. Pricing Details
4. Specifications
5. Restrictions & Policies
6. Owner Information
7. Media Uploads
8. Documents
9. Internal Notes
10. Publish Settings

---

## Property Brochure PDF Generator

Each property detail page must include a prominent **Download Brochure PDF** button.

### Purpose
Generate a branded PDF that agents can instantly share with clients on WhatsApp or email.

### PDF Contents
- Interspace Realtors logo watermark
- Property title and location
- Hero image
- Image gallery (selected photos)
- Key specifications table
- Pricing summary
- Amenities
- Restrictions (pets, bachelors, etc.)
- Owner/agent contact information
- QR code (optional future enhancement)
- Footer with company branding

### PDF UI Features
- Download button
- Preview button (optional)
- Share via WhatsApp button

### Watermark
A light, centered Interspace Realtors logo watermark should appear on every page.

### File Naming Convention
`Embassy-Meadows-Koramangala.pdf`

### Technical Recommendation
Use a server-side PDF generator such as:
- react-pdf
- Puppeteer
- pdf-lib

For the demo, the button can generate a static sample PDF or a mocked download action.

## Property Detail Page Actions

- Edit Property
- Duplicate Property
- Download Brochure PDF
- Share on WhatsApp
- Archive Property


---

# 12. Dashboard Widgets

- KPI cards
- Revenue chart
- Lead funnel
- Top agents
- Recent activity
- Upcoming follow-ups

---

# 13. Security Requirements

- Role-based permissions
- Session timeout
- Audit trail
- Secure file access

---

# 14. Future Enhancements

- Mobile app
- Owner portal
- Tenant portal
- E-signatures
- Calendar sync
- Duplicate lead detection
- AI recommendations

---

# 15. Development Phases

## Phase 1 – Demo MVP
- Authentication
- RBAC
- Dashboard
- Leads
- Properties
- Matching
- Deals
- Broadcast Center

## Phase 2
- Documents
- Owners
- Support services
- Automation

## Phase 3
- External integrations
- Mobile app
- Advanced analytics

---

# 16. Key Selling Points for Client Demo

1. Premium, luxury-inspired interface
2. Real estate-specific workflows
3. WhatsApp-first communication
4. Role-based security
5. Revenue visibility
6. Post-sales service management
7. Fully responsive design

---

# 17. Product Positioning Statement

> A premium real estate CRM tailored for Interspace Realtors that centralizes leads, properties, deals, communications, and post-sales services in a modern, responsive platform designed to improve conversion rates and operational efficiency.

---

# 18. Appendix – Recommended UI Inspiration

Design references:
- Salesforce
- HubSpot
- Linear
- Notion
- Airbnb Host Dashboard

---

# 19. Deliverables That Can Be Generated Next

- Database schema (ERD)
- Prisma schema
- Cursor implementation prompts
- API specifications
- Dummy seed data
- Wireframe descriptions
- Component architecture
- Development roadmap

