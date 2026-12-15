"use client";

import { useState } from "react";
import {
  Database,
  Server,
  Globe,
  Cloud,
  Calendar,
  CreditCard,
  MessageSquare,
  ArrowRight,
  Layers,
  FileCode,
  Clock,
  Users,
  Shirt,
  Search,
  AlertCircle,
  CheckCircle2,
  Construction,
} from "lucide-react";

export function RentalSystemCaseStudy() {
  const [activeTab, setActiveTab] = useState<"overview" | "schema">("overview");

  return (
    <section className="py-16 bg-neutral-50 border-t border-neutral-200">
      <div className="w-full pl-4 pr-6 md:pl-8 md:pr-12 lg:pl-12 lg:pr-16">
        {/* Header Card */}
        <div className="bg-white rounded-xl p-6 mb-6 border border-neutral-200">
          <div className="flex items-center gap-2 mb-3">
            <Shirt className="w-5 h-5 text-neutral-600" />
            <span className="text-sm text-neutral-500 uppercase tracking-wider font-medium">
              Project #2
            </span>
            <span className="ml-auto text-xs px-2 py-1 bg-amber-100 text-amber-700 rounded-full font-medium flex items-center gap-1">
              <Construction className="w-3 h-3" />
              In Progress
            </span>
          </div>
          <h2 className="text-2xl font-semibold mb-3">
            Dress Rental & Reservation System
          </h2>
          <p className="text-neutral-600 mb-4 text-sm leading-relaxed">
            Web-based rental platform for dress and costume reservations.
            Features inquiry system, sizing appointments, reservation calendar,
            automated late fees, and payment tracking. Building with Next.js,
            Prisma ORM, PostgreSQL, and Cloudinary for image storage.
            CORS-enabled API will connect web dashboard and future mobile app.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://github.com/kashidoru/rental-system"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 border border-neutral-300 text-neutral-700 text-sm font-medium rounded-lg hover:bg-neutral-100 transition-colors"
            >
              <FileCode className="w-4 h-4" />
              View on GitHub
            </a>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-neutral-100 p-1 rounded-lg mb-6">
          {[
            {
              id: "overview",
              label: "Overview",
              icon: <Globe className="w-4 h-4" />,
            },
            {
              id: "schema",
              label: "Database Schema",
              icon: <Database className="w-4 h-4" />,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as "overview" | "schema")}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-all ${
                activeTab === tab.id
                  ? "bg-white text-neutral-900 shadow-sm"
                  : "text-neutral-500 hover:text-neutral-700"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-xl p-6 border border-neutral-200">
          {activeTab === "overview" && <OverviewContent />}
          {activeTab === "schema" && <SchemaContent />}
        </div>

        {/* Why This Project */}
        <div className="mt-6 bg-white rounded-xl p-6 border border-neutral-200">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            <h3 className="text-lg font-semibold">Why This Project?</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <FeatureCard
              icon={<Database className="w-4 h-4" />}
              title="Complex Domain Logic"
              description="Unlike simple ordering systems, rental systems require handling time-based availability, overlapping bookings, return deadlines, and late fees. Shows advanced database design skills."
            />
            <FeatureCard
              icon={<Clock className="w-4 h-4" />}
              title="Multi-Step Workflow"
              description="From inquiry → sizing appointment → reservation → pickup → return, this system demonstrates state management and workflow automation with CORS API connecting all components."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-200">
      <div className="flex items-center gap-2 mb-2 text-neutral-700">
        {icon}
        <h4 className="font-semibold text-sm">{title}</h4>
      </div>
      <p className="text-xs text-neutral-600 leading-relaxed">{description}</p>
    </div>
  );
}

function OverviewContent() {
  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-200">
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            <h3 className="font-semibold text-sm">Problem</h3>
          </div>
          <p className="text-xs text-neutral-600 leading-relaxed">
            Rental businesses struggle with manual tracking of item
            availability, sizing appointments, and late returns. Customers need
            a way to browse inventory, check availability for specific dates,
            and make reservations online. Images stored in Cloudinary for
            efficient delivery.
          </p>
        </div>
        <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-200">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="w-4 h-4 text-green-600" />
            <h3 className="font-semibold text-sm">Solution</h3>
          </div>
          <p className="text-xs text-neutral-600 leading-relaxed">
            Building a complete rental platform with real-time availability
            calendar, sizing appointment booking, automated late fee
            calculation, and payment tracking. CORS-enabled API allows future
            mobile app integration.
          </p>
        </div>
      </div>

      {/* Architecture Diagram */}
      <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-200">
        <div className="flex items-center gap-2 mb-4">
          <Layers className="w-4 h-4 text-neutral-600" />
          <h3 className="font-semibold text-sm">System Architecture</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-3 text-xs">
          {/* Frontend */}
          <div className="space-y-2">
            <div className="font-semibold text-neutral-800 text-center mb-2 text-sm">
              Frontend
            </div>
            <div className="bg-white rounded-lg p-3 border border-neutral-300 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Globe className="w-4 h-4 text-neutral-600" />
                <span className="font-semibold text-neutral-800">
                  Next.js 14
                </span>
              </div>
              <ul className="text-neutral-600 space-y-1 text-xs">
                <li>• Customer booking UI</li>
                <li>• Admin dashboard</li>
                <li>• Calendar views</li>
              </ul>
            </div>
          </div>

          {/* API */}
          <div className="space-y-2">
            <div className="font-semibold text-neutral-800 text-center mb-2 text-sm">
              API Layer
            </div>
            <div className="bg-white rounded-lg p-3 border border-neutral-300 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Server className="w-4 h-4 text-neutral-600" />
                <span className="font-semibold text-neutral-800">
                  Next.js API
                </span>
              </div>
              <ul className="text-neutral-600 space-y-1 text-xs">
                <li>• REST endpoints</li>
                <li>• CORS enabled</li>
                <li>• Auth middleware</li>
              </ul>
            </div>
            <div className="bg-white rounded-lg p-3 border border-neutral-300 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Database className="w-4 h-4 text-neutral-600" />
                <span className="font-semibold text-neutral-800">
                  Prisma ORM
                </span>
              </div>
              <ul className="text-neutral-600 space-y-1 text-xs">
                <li>• Type-safe queries</li>
                <li>• Date overlap checks</li>
              </ul>
            </div>
          </div>

          {/* Infrastructure */}
          <div className="space-y-2">
            <div className="font-semibold text-neutral-800 text-center mb-2 text-sm">
              Infrastructure
            </div>
            <div className="bg-white rounded-lg p-3 border border-neutral-300 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Database className="w-4 h-4 text-neutral-600" />
                <span className="font-semibold text-neutral-800">
                  PostgreSQL
                </span>
              </div>
              <ul className="text-neutral-600 space-y-1 text-xs">
                <li>• Railway hosting</li>
                <li>• Time-based queries</li>
              </ul>
            </div>
            <div className="bg-white rounded-lg p-3 border border-neutral-300 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Cloud className="w-4 h-4 text-neutral-600" />
                <span className="font-semibold text-neutral-800">
                  Cloudinary
                </span>
              </div>
              <ul className="text-neutral-600 space-y-1 text-xs">
                <li>• Dress photos</li>
                <li>• Image optimization</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Flow */}
        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-neutral-500">
          <span className="px-2 py-1 bg-neutral-100 rounded border border-neutral-200">
            Customer Web
          </span>
          <ArrowRight className="w-4 h-4" />
          <span className="px-2 py-1 bg-neutral-100 rounded border border-neutral-200">
            CORS API
          </span>
          <ArrowRight className="w-4 h-4" />
          <span className="px-2 py-1 bg-neutral-100 rounded border border-neutral-200">
            PostgreSQL + Cloudinary
          </span>
        </div>
      </div>

      {/* Key Features */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <CheckCircle2 className="w-4 h-4 text-neutral-600" />
          <h3 className="font-semibold text-sm">Key Features</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-3">
          <FeatureCard
            icon={<Calendar className="w-4 h-4" />}
            title="Availability Calendar"
            description="Date-based availability checking that prevents double-booking and shows real-time inventory status."
          />
          <FeatureCard
            icon={<Clock className="w-4 h-4" />}
            title="Sizing Appointments"
            description="Time-slot booking system for fitting appointments before finalizing reservations."
          />
          <FeatureCard
            icon={<CreditCard className="w-4 h-4" />}
            title="Automated Billing"
            description="Late fee calculation, partial payments, and payment status tracking."
          />
          <FeatureCard
            icon={<MessageSquare className="w-4 h-4" />}
            title="Inquiry System"
            description="Pre-reservation inquiries for customers to ask about items before booking."
          />
          <FeatureCard
            icon={<Layers className="w-4 h-4" />}
            title="Status Workflows"
            description="PENDING → CONFIRMED → PICKED_UP → RETURNED state management."
          />
          <FeatureCard
            icon={<Database className="w-4 h-4" />}
            title="Conflict Prevention"
            description="Database constraints prevent double-booking the same item for overlapping dates."
          />
        </div>
      </div>
    </div>
  );
}

function SchemaContent() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-neutral-600">
        Database designed for time-based booking conflicts, payment tracking,
        and multi-step workflows. CORS-enabled API will allow secure
        cross-origin requests from web and future mobile clients.
      </p>
      <div className="bg-neutral-900 text-neutral-100 p-4 rounded-lg font-mono text-xs overflow-x-auto">
        <pre>{`model User {
  id            String        @id @default(cuid())
  email         String        @unique
  name          String
  role          UserRole      @default(CUSTOMER)
  reservations  Reservation[]
  inquiries     Inquiry[]
  appointments  Appointment[]
  payments      Payment[]
}

model Item {
  id            String        @id @default(cuid())
  name          String
  category      ItemCategory
  size          String
  color         String
  dailyRate     Decimal
  images        String[]      // Cloudinary URLs
  availability  AvailabilityStatus @default(AVAILABLE)
  reservations  Reservation[]
}

model Reservation {
  id            String            @id @default(cuid())
  userId        String
  itemId        String
  startDate     DateTime
  endDate       DateTime
  status        ReservationStatus @default(PENDING)
  totalPrice    Decimal
  lateFee       Decimal           @default(0)
  user          User              @relation(fields: [userId], references: [id])
  item          Item              @relation(fields: [itemId], references: [id])
  
  @@index([itemId, startDate, endDate])
}`}</pre>
      </div>
      <div className="grid md:grid-cols-2 gap-3">
        <div className="bg-neutral-50 rounded-lg p-3 border border-neutral-200">
          <h4 className="font-semibold text-sm mb-2">Key Enums</h4>
          <ul className="text-xs text-neutral-600 space-y-1">
            <li>
              <span className="font-mono">UserRole:</span> CUSTOMER | ADMIN |
              STAFF
            </li>
            <li>
              <span className="font-mono">ReservationStatus:</span> PENDING |
              CONFIRMED | PICKED_UP | RETURNED | CANCELLED
            </li>
            <li>
              <span className="font-mono">PaymentStatus:</span> PENDING |
              PARTIAL | PAID | REFUNDED
            </li>
            <li>
              <span className="font-mono text-neutral-700">InquiryStatus:</span>{" "}
              OPEN, RESPONDED, CLOSED
            </li>
          </ul>
        </div>
        <div className="p-4 bg-white rounded-lg border border-neutral-200">
          <h4 className="font-semibold mb-2">Complex Queries</h4>
          <ul className="text-sm text-neutral-600 space-y-1">
            <li>• Date overlap detection for reservations</li>
            <li>• Time-slot availability for appointments</li>
            <li>• Late fee calculation based on return date</li>
            <li>• Payment balance tracking per reservation</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
