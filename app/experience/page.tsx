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
      title: "2024 - Present",
      content: (
        <div className={s.itemContainer}>

          <div className={s.itemFlexContainer}>
            <div className={s.iconContainerBlue}>
              <Rocket className={s.iconBlue} />
            </div>

            <div>
              <h3 className={s.contentTitle}>
                Software Developer & Mobile Developer - Padii
              </h3>

              <p className={s.contentSubtitle}>
               working with both Content Management <br/>Systems (CMS) and custom solutions.
              </p>

              <p className={s.contentSubtitle}>
                Remote
              </p>
            </div>
          </div>

          <ul className={s.list}>
            <li className={s.listItem}>
              <span className={s.bulletBlue} />
              Developed and maintained mobile applications using Java,<br/> focusing on performance optimization and seamless user experience.
            </li>

            <li className={s.listItem}>
              <span className={s.bulletBlue} />
             Assisted in website maintenance, <br/>troubleshooting, and optimization 
            </li>

            <li className={s.listItem}>
              <span className={s.bulletBlue} />
              Implemented core features such as user authentication, course enrollment,<br/> and progress tracking, aligning the LMS with business goals
            </li>
          </ul>

          <div className={s.techBadgesContainer}>
            <span className={s.techBadge}>Php</span>
            <span className={s.techBadge}>Java</span>
            <span className={s.techBadge}>Supabase</span>
            <span className={s.techBadge}>TypeScript</span>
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
               Software Developer & Instructor - Opus Ltd
              </h3>

              <p className={s.contentSubtitle}>
               Designed, developed, and deployed <br/>scalable web applications using PHP, Laravel and Flutter
              </p>

              <p className={s.contentSubtitle}>
                Onsite
              </p>
            </div>
          </div>

          <ul className={s.list}>
            <li className={s.listItem}>
              <span className={s.bulletBlue} />
              Conducted one-on-one and group tutoring sessions.
            </li>

            <li className={s.listItem}>
              <span className={s.bulletBlue} />
             Delivered technical workshops on modern frameworks
            </li>

            <li className={s.listItem}>
              <span className={s.bulletBlue} />
              Guided Student on writing clean coding, version control (Git), debugging, and project structuring.
            </li>
          </ul>

          <div className={s.techBadgesContainer}>
            <span className={s.techBadge}>Php</span>
            <span className={s.techBadge}>Cms</span>
            <span className={s.techBadge}>Laravel</span>
            <span className={s.techBadge}>MySQL</span>
          </div>

        </div>
      ),
    },

    {
      title: "2022 - 2024",
      content: (
        <div className={s.itemContainer}>

          <div className={s.itemFlexContainer}>
            <div className={s.iconContainerBlue}>
              <Code2 className={s.iconBlue} />
            </div>

            <div>
              <h3 className={s.contentTitle}>
               Web Developer - Jebstrut Ltd 
              </h3>

              <p className={s.contentSubtitle}>
                Designed and maintained websites using <br/>Content Management Systems (CMS).
              </p>

              <p className={s.contentSubtitle}>
                Remote
              </p>
            </div>
          </div>

          <ul className={s.list}>
            <li className={s.listItem}>
              <span className={s.bulletBlue} />
              Implemented backup and data integrity <br/>systems to safeguard company information.
            </li>

            <li className={s.listItem}>
              <span className={s.bulletBlue} />
              Conducted thorough testing and debugging to optimize <br/>performance and guarantee a seamless user experience.
            </li>

            <li className={s.listItem}>
              <span className={s.bulletBlue} />
            Provided support, enhancing functionality<br/> and ensuring reliability for business operations.
            </li>
          </ul>

          <div className={s.techBadgesContainer}>
            <span className={s.techBadge}>Php</span>
            <span className={s.techBadge}>React</span>
            <span className={s.techBadge}>Cms</span>
            <span className={s.techBadge}>Wordpress</span>
            <span className={s.techBadge}>Plugins</span>
          </div>

        </div>
      ),
    },

    {
      title: "2020 - 2023",
      content: (
        <div className={s.itemContainer}>

          <div className={s.itemFlexContainer}>
            <div className={s.iconContainerBlue}>
              <Rocket className={s.iconBlue} />
            </div>

            <div>
              <h3 className={s.contentTitle}>
                Web Development Intern - Dovetech
              </h3>

              <p className={s.contentSubtitle}>
               working with both Content Management <br/>Systems (CMS) and custom solutions
              </p>

              <p className={s.contentSubtitle}>
              Onsite
              </p>
            </div>
          </div>

          <ul className={s.list}>
            <li className={s.listItem}>
              <span className={s.bulletBlue} />
               Designed and developed responsive websites
            </li>

            <li className={s.listItem}>
              <span className={s.bulletBlue} />
               Assisted in website maintenance, <br/>troubleshooting, and optimization 
            </li>

            <li className={s.listItem}>
              <span className={s.bulletBlue} />
               Collaborated with senior developers to <br/>understand best practices in frontend and backend development
            </li>
          </ul>

          <div className={s.techBadgesContainer}>
            <span className={s.techBadge}>Html</span>
            <span className={s.techBadge}>Css</span>
            <span className={s.techBadge}>Cms</span>
            <span className={s.techBadge}>Javascript</span>
            <span className={s.techBadge}>Wordpress</span>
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