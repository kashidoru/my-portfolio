"use client";

import { useState } from "react";
import {
  Database,
  Server,
  Smartphone,
  Globe,
  Shield,
  Cloud,
  ArrowRight,
  Layers,
  FileCode,
  AlertCircle,
  CheckCircle2,
  Clock,
  Users,
  BookOpen,
  QrCode,
  CreditCard,
  Search,
} from "lucide-react";

export function KCMICaseStudy() {
  const [activeTab, setActiveTab] = useState<"overview" | "schema" | "api">(
    "overview",
  );

  return (
    <section className="py-16 bg-white border-t border-neutral-200">
      <div className="w-full pl-4 pr-6 md:pl-8 md:pr-12 lg:pl-12 lg:pr-16">
        {/* Header Card */}
        <div className="bg-neutral-50 rounded-xl p-6 mb-6 border border-neutral-200">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-5 h-5 text-neutral-600" />
            <span className="text-sm text-neutral-500 uppercase tracking-wider font-medium">
              Featured Project
            </span>
          </div>
          <h2 className="text-2xl font-semibold mb-3">
            KCMI Library Management System
          </h2>
          <p className="text-neutral-600 mb-4 text-sm leading-relaxed">
            Enterprise-grade library system serving 500+ books. Built with
            Next.js, Prisma ORM, MySQL database, and Cloudinary image storage.
            Features web dashboard for librarians and React Native mobile app
            for members. CORS-enabled API connects web and mobile platforms
            securely.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://kcmi-library-system.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition-colors"
            >
              <Globe className="w-4 h-4" />
              Live Demo
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/kashidoru/kcmi-library-system"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 border border-neutral-300 text-neutral-700 text-sm font-medium rounded-lg hover:bg-neutral-100 transition-colors"
            >
              <FileCode className="w-4 h-4" />
              GitHub
            </a>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <StatCard
            icon={<Database className="w-4 h-4" />}
            value="18"
            label="Database Models"
          />
          <StatCard
            icon={<Layers className="w-4 h-4" />}
            value="19"
            label="Status Enums"
          />
          <StatCard
            icon={<Smartphone className="w-4 h-4" />}
            value="2"
            label="Platforms"
          />
          <StatCard
            icon={<BookOpen className="w-4 h-4" />}
            value="500+"
            label="Books Managed"
          />
        </div>

        {/* Tech Stack */}
        <div className="bg-neutral-50 rounded-lg p-4 mb-6 border border-neutral-200">
          <div className="flex items-center gap-2 mb-3">
            <Server className="w-4 h-4 text-neutral-600" />
            <span className="text-sm font-medium text-neutral-700">
              Tech Stack
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              "Next.js 14",
              "Prisma ORM",
              "MySQL",
              "TypeScript",
              "React Native Expo",
              "Cloudinary",
              "CORS API",
            ].map((tech) => (
              <span
                key={tech}
                className="text-xs px-2 py-1 bg-white border border-neutral-200 text-neutral-600 rounded-md"
              >
                {tech}
              </span>
            ))}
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
            {
              id: "api",
              label: "API Reference",
              icon: <FileCode className="w-4 h-4" />,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as "overview" | "schema" | "api")}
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
        <div className="bg-neutral-50 rounded-xl p-6 border border-neutral-200">
          {activeTab === "overview" && <OverviewContent />}
          {activeTab === "schema" && <SchemaContent />}
          {activeTab === "api" && <APIContent />}
        </div>

        {/* Engineering Challenges */}
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-5 h-5 text-neutral-600" />
            <h3 className="text-lg font-semibold">Engineering Challenges</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <ChallengeCard
              icon={<Database className="w-4 h-4" />}
              title="Complex Entity Relationships"
              description="Books have multiple copies (bookcopy), each with condition and status. Borrowing tracks individual copies while reservations track books — requiring transaction handling to prevent double-booking."
            />
            <ChallengeCard
              icon={<Users className="w-4 h-4" />}
              title="Multi-Role Authorization"
              description="Role-based access for Students (3 books, 7 days), Teachers (5 books, 14 days), Librarians (10 books, 30 days), and Admins with dashboard permissions."
            />
            <ChallengeCard
              icon={<CreditCard className="w-4 h-4" />}
              title="Automated Fine System"
              description="Fine calculation triggers when books become overdue. Tracks partial payments, supports waivers, with transaction logging for audit trails. Status: UNPAID → PARTIAL → PAID."
            />
            <ChallengeCard
              icon={<Search className="w-4 h-4" />}
              title="DDC Classification"
              description="Dewey Decimal Classification system for professional library categorization. Books assigned DDC numbers with parent-child category relationships for precise shelf location tracking."
            />
          </div>
        </div>

        {/* Mobile App */}
        <div className="mt-6 bg-neutral-50 rounded-xl p-6 border border-neutral-200">
          <div className="flex items-center gap-2 mb-4">
            <Smartphone className="w-5 h-5 text-neutral-600" />
            <h3 className="text-lg font-semibold">React Native Mobile App</h3>
          </div>
          <p className="text-sm text-neutral-600 mb-4">
            Companion mobile app built with React Native and Expo. Members
            browse catalog, check availability, view loans, and make
            reservations. CORS-enabled API ensures secure communication between
            mobile app and backend.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {["Login", "Catalog", "Details", "Loans"].map((screen) => (
              <div
                key={screen}
                className="aspect-[9/16] bg-neutral-200 rounded-lg flex items-center justify-center border-2 border-dashed border-neutral-300"
              >
                <span className="text-xs text-neutral-500">{screen}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-neutral-500 mt-3">
            Add screenshots to /public/images/mobile-app/
          </p>
        </div>
      </div>
    </section>
  );
}

function StatCard({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-200">
      <div className="flex items-center gap-2 mb-2 text-neutral-600">
        {icon}
      </div>
      <div className="text-2xl font-semibold text-neutral-900">{value}</div>
      <div className="text-xs text-neutral-500">{label}</div>
    </div>
  );
}

function ChallengeCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white rounded-lg p-4 border border-neutral-200">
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
      {/* 300-word case study content per content guide */}
      <div className="space-y-4 text-sm text-neutral-600 leading-relaxed">
        <p>
          <strong className="text-neutral-900">Problem:</strong> KCMI library
          lost track of 200+ books annually. Manual card system failing. Staff
          spent hours on borrowing and returns with no visibility into
          availability.
        </p>
        <p>
          <strong className="text-neutral-900">Who:</strong> Librarians, 500+
          students and teachers at private school. Non-technical users who
          needed intuitive interface.
        </p>
        <p>
          <strong className="text-neutral-900">Solution:</strong> Built web app
          + React Native mobile app with barcode scanning. Real-time
          availability, borrowing workflows, and role-based access for
          librarians and students.
        </p>
        <p>
          <strong className="text-neutral-900">What was hard:</strong> Designing
          reservation queue system to prevent double-booking. Handling 19
          different status transitions correctly. Making it work offline for
          mobile scanner.
        </p>
        <p>
          <strong className="text-neutral-900">What I&apos;d change:</strong> Add
          automated email reminders for overdue books. Implement better
          analytics dashboard for librarians to track popular books and predict
          demand.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-3 pt-4 border-t border-neutral-200">
        <div className="text-center">
          <div className="text-2xl font-semibold text-neutral-900">18</div>
          <div className="text-xs text-neutral-500">Database Models</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-semibold text-neutral-900">12</div>
          <div className="text-xs text-neutral-500">API Endpoints</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-semibold text-neutral-900">6 weeks</div>
          <div className="text-xs text-neutral-500">Delivery</div>
        </div>
      </div>
    </div>
  );
}

function SchemaContent() {
  const models = [
    {
      name: "book",
      icon: <BookOpen className="w-4 h-4" />,
      description: "Master catalog with DDC, QR codes, shelf locations",
      fields: ["id (ISBN)", "title", "author", "ddc", "qrCode", "location"],
    },
    {
      name: "bookcopy",
      icon: <Layers className="w-4 h-4" />,
      description: "Individual copies with condition tracking",
      fields: ["id", "bookId", "copyNum", "condition", "status", "qr"],
    },
    {
      name: "user",
      icon: <Users className="w-4 h-4" />,
      description: "Multi-role users with photo verification",
      fields: ["id", "email", "role", "name", "status", "photos"],
    },
    {
      name: "borrowtransaction",
      icon: <Clock className="w-4 h-4" />,
      description: "Active loans with condition tracking",
      fields: ["id", "userId", "bookId", "copyId", "dates", "status"],
    },
    {
      name: "bookreservation",
      icon: <CheckCircle2 className="w-4 h-4" />,
      description: "Priority queue with expiry dates",
      fields: ["id", "bookId", "userId", "dates", "priority", "status"],
    },
    {
      name: "fine",
      icon: <CreditCard className="w-4 h-4" />,
      description: "Automated fines with partial payments",
      fields: ["id", "transactionId", "userId", "amount", "paid", "status"],
    },
  ];

  return (
    <div className="space-y-4">
      <p className="text-sm text-neutral-600">
        18 normalized models with 19 enums. Cloudinary stores book/user images.
        CORS-enabled API allows secure cross-origin requests from mobile app.
      </p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
        {models.map((model) => (
          <div
            key={model.name}
            className="bg-white rounded-lg p-3 border border-neutral-200"
          >
            <div className="flex items-center gap-2 mb-2 text-neutral-700">
              {model.icon}
              <h4 className="font-mono text-sm font-semibold">{model.name}</h4>
            </div>
            <p className="text-xs text-neutral-500 mb-2">{model.description}</p>
            <div className="flex flex-wrap gap-1">
              {model.fields.map((field) => (
                <span
                  key={field}
                  className="text-xs px-1.5 py-0.5 bg-neutral-100 text-neutral-600 rounded"
                >
                  {field}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-lg p-3 border border-neutral-200">
        <h4 className="font-semibold text-sm mb-3">Key Enums</h4>
        <div className="grid md:grid-cols-2 gap-2 text-xs">
          <div className="font-mono text-neutral-700 bg-neutral-50 p-2 rounded">
            user_role: STUDENT | TEACHER | LIBRARIAN | ADMIN
          </div>
          <div className="font-mono text-neutral-700 bg-neutral-50 p-2 rounded">
            bookcopy_status: AVAILABLE | BORROWED | RESERVED | LOST | DAMAGED
          </div>
          <div className="font-mono text-neutral-700 bg-neutral-50 p-2 rounded">
            fine_status: UNPAID | PARTIAL | PAID | WAIVED
          </div>
          <div className="font-mono text-neutral-700 bg-neutral-50 p-2 rounded">
            reservation_status: ACTIVE | READY | EXPIRED | FULFILLED | CANCELLED
          </div>
        </div>
      </div>
    </div>
  );
}

function APIContent() {
  const endpoints = [
    { method: "GET", path: "/api/books", description: "List all books" },
    { method: "GET", path: "/api/books/:id", description: "Get book details" },
    {
      method: "POST",
      path: "/api/borrow",
      description: "Create borrow transaction",
    },
    { method: "GET", path: "/api/borrows", description: "List user loans" },
    { method: "POST", path: "/api/return", description: "Process book return" },
    { method: "POST", path: "/api/reserve", description: "Create reservation" },
    {
      method: "GET",
      path: "/api/reservations",
      description: "List reservations",
    },
    {
      method: "POST",
      path: "/api/fines/:id/pay",
      description: "Process payment",
    },
    { method: "POST", path: "/api/renew", description: "Request renewal" },
    { method: "POST", path: "/api/report", description: "Report lost/damaged" },
  ];

  return (
    <div className="space-y-4">
      <p className="text-sm text-neutral-600">
        REST API with CORS enabled for cross-origin requests from mobile app.
        JWT authentication middleware on all endpoints. Cloudinary integration
        for image uploads.
      </p>
      <div className="space-y-2">
        {endpoints.map((endpoint) => (
          <div
            key={endpoint.path}
            className="flex items-center gap-3 p-3 bg-white rounded-lg border border-neutral-200"
          >
            <span
              className={`text-xs font-mono font-semibold px-2 py-1 rounded ${
                endpoint.method === "GET"
                  ? "bg-blue-100 text-blue-700"
                  : endpoint.method === "POST"
                    ? "bg-green-100 text-green-700"
                    : "bg-amber-100 text-amber-700"
              }`}
            >
              {endpoint.method}
            </span>
            <span className="font-mono text-sm text-neutral-700">
              {endpoint.path}
            </span>
            <span className="text-xs text-neutral-500 ml-auto">
              {endpoint.description}
            </span>
          </div>
        ))}
      </div>
      <div className="bg-neutral-100 rounded-lg p-3 text-xs text-neutral-600">
        <div className="flex items-center gap-2 mb-2">
          <Shield className="w-4 h-4" />
          <span className="font-semibold">Security</span>
        </div>
        <ul className="space-y-1 ml-6">
          <li>• CORS configured for mobile app origin</li>
          <li>• JWT token authentication required</li>
          <li>• Role-based access control</li>
          <li>• Input validation with Zod</li>
        </ul>
      </div>
    </div>
  );
}
