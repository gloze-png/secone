"use client";

import {
  Rocket,
  Briefcase,
  Code2,
} from "lucide-react";

import { timelineStyles as s } from "@/public/dummyStyles";
import { Timeline } from "@/app/component/ui/timeline";

export default function TimelineDemo() {

  // =========================================================
  // CAREER TIMELINE DATA
  // =========================================================

  const data = [
    {
      title: "2023 - 2024",
      content: (
        <div className={s.itemContainer}>

          <div className={s.itemFlexContainer}>
            <div className={s.iconContainerBlue}>
              <Rocket className={s.iconBlue} />
            </div>

            <div>
              <h3 className={s.contentTitle}>
                Software Developer / Tutor
              </h3>

              <p className={s.contentSubtitle}>
                Building SaaS Products & Teaching Technology
              </p>

              <p className={s.contentSubtitle}>
                Hybrid
              </p>
            </div>
          </div>

          <ul className={s.list}>
            <li className={s.listItem}>
              <span className={s.bulletBlue} />
              Built SaaS products for startups and businesses
            </li>

            <li className={s.listItem}>
              <span className={s.bulletBlue} />
              Developed payment and business management applications
            </li>

            <li className={s.listItem}>
              <span className={s.bulletBlue} />
              Taught programming and software development
            </li>
          </ul>

          <div className={s.techBadgesContainer}>
            <span className={s.techBadge}>React</span>
            <span className={s.techBadge}>Flutter</span>
            <span className={s.techBadge}>Firebase</span>
          </div>

        </div>
      ),
    },

    {
      title: "2024 - 2025",
      content: (
        <div className={s.itemContainer}>

          <div className={s.itemFlexContainer}>
            <div className={s.iconContainerBlue}>
              <Briefcase className={s.iconBlue} />
            </div>

            <div>
              <h3 className={s.contentTitle}>
                Full-Stack Software Developer
              </h3>

              <p className={s.contentSubtitle}>
                SaaS, Web Applications & Digital Products
              </p>

              <p className={s.contentSubtitle}>
                Hybrid
              </p>
            </div>
          </div>

          <ul className={s.list}>
            <li className={s.listItem}>
              <span className={s.bulletBlue} />
              Developed full-stack web applications
            </li>

            <li className={s.listItem}>
              <span className={s.bulletBlue} />
              Designed REST APIs and database architectures
            </li>

            <li className={s.listItem}>
              <span className={s.bulletBlue} />
              Worked with startups to turn ideas into production applications
            </li>
          </ul>

          <div className={s.techBadgesContainer}>
            <span className={s.techBadge}>Next.js</span>
            <span className={s.techBadge}>Node.js</span>
            <span className={s.techBadge}>Laravel</span>
            <span className={s.techBadge}>MySQL</span>
          </div>

        </div>
      ),
    },

    {
      title: "2025 - 2026",
      content: (
        <div className={s.itemContainer}>

          <div className={s.itemFlexContainer}>
            <div className={s.iconContainerBlue}>
              <Code2 className={s.iconBlue} />
            </div>

            <div>
              <h3 className={s.contentTitle}>
                Full-Stack Developer
              </h3>

              <p className={s.contentSubtitle}>
                AI Products, SaaS & Automation
              </p>

              <p className={s.contentSubtitle}>
                Remote
              </p>
            </div>
          </div>

          <ul className={s.list}>
            <li className={s.listItem}>
              <span className={s.bulletBlue} />
              Built AI-powered SaaS applications
            </li>

            <li className={s.listItem}>
              <span className={s.bulletBlue} />
              Integrated AI SDKs and conversational AI systems
            </li>

            <li className={s.listItem}>
              <span className={s.bulletBlue} />
              Built and deployed production applications using modern cloud infrastructure
            </li>
          </ul>

          <div className={s.techBadgesContainer}>
            <span className={s.techBadge}>TypeScript</span>
            <span className={s.techBadge}>Next.js</span>
            <span className={s.techBadge}>Convex</span>
            <span className={s.techBadge}>AWS</span>
            <span className={s.techBadge}>Vercel</span>
          </div>

        </div>
      ),
    },

    {
      title: "2026 - Present",
      content: (
        <div className={s.itemContainer}>

          <div className={s.itemFlexContainer}>
            <div className={s.iconContainerBlue}>
              <Rocket className={s.iconBlue} />
            </div>

            <div>
              <h3 className={s.contentTitle}>
                Software Engineer
              </h3>

              <p className={s.contentSubtitle}>
                AI, SaaS & Scalable Digital Products
              </p>

              <p className={s.contentSubtitle}>
                Remote
              </p>
            </div>
          </div>

          <ul className={s.list}>
            <li className={s.listItem}>
              <span className={s.bulletBlue} />
              Building scalable SaaS and AI-powered applications
            </li>

            <li className={s.listItem}>
              <span className={s.bulletBlue} />
              Designing modern full-stack architectures
            </li>

            <li className={s.listItem}>
              <span className={s.bulletBlue} />
              Working with startups to develop and launch digital products
            </li>
          </ul>

          <div className={s.techBadgesContainer}>
            <span className={s.techBadge}>Next.js</span>
            <span className={s.techBadge}>TypeScript</span>
            <span className={s.techBadge}>AI SDK</span>
            <span className={s.techBadge}>AWS</span>
            <span className={s.techBadge}>Docker</span>
          </div>

        </div>
      ),
    },
  ];


  // =========================================================
  // RENDER
  // =========================================================

  return (
    <section className={s.container}>
      <div className={s.innerContainer}>

        {/* ===================================================
            HEADER
        =================================================== */}

        <header className="mb-12">

          <div className={s.timelineBadge}>
            <span>Career Timeline</span>
          </div>

          <h1 className={s.mainTitle}>
            Changelog From My Journey
          </h1>

          <p className={s.mainParagraph}>
            A timeline of my journey through software development,
            startups, teaching, and building digital products.
            <br />
            From early projects to AI-powered production applications.
          </p>

        </header>


        {/* ===================================================
            LEGEND
        =================================================== */}

        <div className="mb-12 flex flex-wrap gap-6">

          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-blue-600" />

            <span className={s.legendText}>
              Current Role
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-purple-600" />

            <span className={s.legendText}>
              AI & SaaS
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-green-600" />

            <span className={s.legendText}>
              Startup
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-amber-600" />

            <span className={s.legendText}>
              Career Growth
            </span>
          </div>

        </div>


        {/* ===================================================
            CAREER TIMELINE
        =================================================== */}

        <section className="w-full">
          <Timeline data={data} />
        </section>


        {/* ===================================================
            TECHNOLOGIES MASTERED
        =================================================== */}

        <section className={s.techSectionContainer}>

          <div className={s.techSectionHeader}>

            <div className={s.techSectionIconContainer}>
              <Code2 className={s.techSectionIcon} />
            </div>

            <div>
              <h3 className={s.techSectionTitle}>
                Technologies Mastered
              </h3>

              <p className={s.techSectionSubtitle}>
                Full-stack expertise across a modern technology stack
              </p>
            </div>

          </div>


          {/* Technology Grid */}

          <div className={s.techGrid}>

            {/* Frontend */}
            <div className={s.techCard}>

              <div className={`${s.techCardTitle} ${s.textBlue}`}>
                Frontend
              </div>

              <div className={s.techCardContent}>
                React, TypeScript, Tailwind CSS, Next.js,
                HTML, CSS
              </div>

            </div>


            {/* Backend */}
            <div className={s.techCard}>

              <div className={`${s.techCardTitle} ${s.textBlue}`}>
                Backend
              </div>

              <div className={s.techCardContent}>
                Node.js, Express.js, Laravel, PHP,
                REST APIs
              </div>

            </div>


            {/* Database */}
            <div className={s.techCard}>

              <div className={`${s.techCardTitle} ${s.textBlue}`}>
                Database
              </div>

              <div className={s.techCardContent}>
                MySQL, PostgreSQL, MongoDB, Supabase,
                Convex
              </div>

            </div>


            {/* AI */}
            <div className={s.techCard}>

              <div className={`${s.techCardTitle} ${s.textCyan}`}>
                AI & Automation
              </div>

              <div className={s.techCardContent}>
                AI SDK, Gemini AI, Vapi, AI integrations,
                n8n
              </div>

            </div>


            {/* Cloud & DevOps */}
            <div className={s.techCard}>

              <div className={`${s.techCardTitle} ${s.textBlue}`}>
                Cloud & DevOps
              </div>

              <div className={s.techCardContent}>
                AWS, Vercel, Docker, Git, GitHub,
                CI/CD
              </div>

            </div>


            {/* Mobile */}
            <div className={s.techCard}>

              <div className={`${s.techCardTitle} ${s.textBlue}`}>
                Mobile
              </div>

              <div className={s.techCardContent}>
                Flutter, Android Studio, Firebase
              </div>

            </div>

          </div>

        </section>


        {/* ===================================================
            CURRENTLY LEARNING
        =================================================== */}

        <section className="mt-16">

          <div className={s.techSectionHeader}>

            <div className={s.techSectionIconContainer}>
              <Rocket className={s.techSectionIcon} />
            </div>

            <div>
              <h3 className={s.techSectionTitle}>
                Currently Learning
              </h3>

              <p className={s.techSectionSubtitle}>
                Exploring new technologies and expanding my engineering toolkit
              </p>
            </div>

          </div>


          {/* Learning Grid */}

          <div className={s.techGrid}>

            {/* Web3 */}
            <div className={s.techCard}>

              <div className={`${s.techCardTitle} ${s.textBlue}`}>
                Web3
              </div>

              <div className={s.techCardContent}>
                Blockchain, Smart Contracts, Wallet Integration,
                Decentralized Applications (dApps)
              </div>

            </div>


            {/* Blockchain Development */}
            <div className={s.techCard}>

              <div className={`${s.techCardTitle} ${s.textBlue}`}>
                Blockchain Development
              </div>

              <div className={s.techCardContent}>
                Solidity, Ethereum, EVM,
                Smart Contract Development
              </div>

            </div>


            {/* Web3 Frontend */}
            <div className={s.techCard}>

              <div className={`${s.techCardTitle} ${s.textCyan}`}>
                Web3 Frontend
              </div>

              <div className={s.techCardContent}>
                Wallet Connectivity, Web3 APIs,
                dApp Architecture
              </div>

            </div>

          </div>

        </section>

      </div>
    </section>
  );
}