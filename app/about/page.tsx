import Link from "next/link"
import { aboutPageStyles } from "@/public/dummyStyles"
import { BackgroundBeamsWithCollision } from "../component/ui/background-beams-with-collision";


export default function AboutPage() {



    const interests = [
        "FULL-STACK DEV",
        "AI ENGINEER",
        "LLMS",
        "MUSIC",
        "STUDING",
        "READING",
    ];

    const techStack = [
        "React",
        "LLM",
        "Php",
        "Next.js",
        "TypeScript",
        "Postgres",
        "Redis",
        "Mysql",
        "Laravel",
    ];

    const email = "gloryope247@gmail.com"



    const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;



    return (
        <div className={aboutPageStyles.pageContainer}>
            <div className={aboutPageStyles.contentContainer}>
                <div className={aboutPageStyles.backgroundContainer}>
                    <div className={aboutPageStyles.backgroundEffect}>
                        <BackgroundBeamsWithCollision />
                    </div>
                    <div className={aboutPageStyles.contentWrapper}>
                        <h1 className={aboutPageStyles.mainHeading}>
                            Glory Opeoluwa
                        </h1>
                        <div className={aboutPageStyles.interestsContainer}>
                            {interests.map((interest, index) => (
                                <span key={interest} className={aboutPageStyles.interestItem}>
                                    {interest}{
                                        index < interests.length - 1 && (
                                            <span className={aboutPageStyles.interestSeparator}>

                                            </span>

                                        )
                                    }
                                </span>

                            ))}

                        </div>
                        <div className={aboutPageStyles.techStackContainer}>
                            {techStack.map((tech) => (
                                <span key={tech} className={aboutPageStyles.techPill}>
                                    {tech}
                                </span>
                            ))}

                        </div>
                        {/* Content Section */}
                        <div className={aboutPageStyles.sectionsContainer}>

                            {/* Who I Am */}
                            <section>
                                <h2 className={aboutPageStyles.sectionHeading}>
                                    Who I Am
                                </h2>

                                <p className={aboutPageStyles.paragraph}>
                                    Hello! I&apos;m Glory Opeoluwa, a Nigerian software engineer passionate
                                    about building practical digital products that solve real-world
                                    problems. I work across the full stack, from designing responsive
                                    interfaces to building APIs, databases, AI-powered features, and
                                    scalable backend systems.
                                </p>
                            </section>


                            {/* What I Do */}
                            <section>
                                <h2 className={aboutPageStyles.sectionHeading}>
                                    What I Do
                                </h2>

                                <p className={aboutPageStyles.paragraph}>
                                    I build full-stack web applications, SaaS products, AI-powered
                                    tools, and automation systems. My stack includes{" "}
                                    <strong>Next.js, React, TypeScript, Node.js, Laravel, PHP,
                                        PostgreSQL, MySQL, MongoDB, Supabase, and Convex</strong>.
                                    I also work with AI technologies such as AI SDK, Gemini AI,
                                    and Vapi to build intelligent and conversational experiences.
                                </p>
                            </section>


                            {/* My Journey */}
                            <section>
                                <h2 className={aboutPageStyles.sectionHeading}>
                                    My Journey
                                </h2>

                                <p className={aboutPageStyles.paragraph}>
                                    My journey started with building websites and small applications
                                    and gradually grew into full-stack software development. Since
                                    then, I&apos;ve worked on SaaS platforms, learning management
                                    systems, real-time applications, AI tools, business platforms,
                                    and custom digital products. I&apos;ve also had the opportunity
                                    to work with startups and businesses, turning ideas into
                                    functional and production-ready applications.
                                </p>
                            </section>


                            {/* What I&apos;m Building */}
                            <section>
                                <h2 className={aboutPageStyles.sectionHeading}>
                                    What I&apos;m Building
                                </h2>

                                <p className={aboutPageStyles.paragraph}>
                                    I&apos;m currently focused on AI-powered products, SaaS,
                                    automation, and scalable web applications. I enjoy exploring
                                    how AI can be integrated into everyday software to make products
                                    smarter, faster, and easier to use — from conversational AI
                                    and intelligent assistants to automated business workflows.
                                </p>
                            </section>


                            {/* My Approach */}
                            <section>
                                <h2 className={aboutPageStyles.sectionHeading}>
                                    My Approach
                                </h2>

                                <p className={aboutPageStyles.paragraph}>
                                    I believe good software is more than just writing code. It should
                                    solve a clear problem, provide a great user experience, and be
                                    reliable enough to grow with its users. I focus on building
                                    products that are simple to use, maintainable under the hood,
                                    and capable of evolving as the needs of the business change.
                                </p>
                            </section>


                            {/* Beyond Code */}
                            <section>
                                <h2 className={aboutPageStyles.sectionHeading}>
                                    Beyond Code
                                </h2>

                                <p className={aboutPageStyles.paragraph}>
                                    Outside of development, I enjoy teaching technology, learning new
                                    engineering concepts, exploring emerging technologies, and working
                                    on ideas that can become useful products. I&apos;m particularly
                                    interested in AI, automation, software architecture, startups,
                                    and the future of digital products.
                                </p>
                            </section>

                        </div>
                        <div className={aboutPageStyles.ctaContainer}>
                            <Link
                                href="/contact"
                                className={aboutPageStyles.primaryButton}
                                aria-label="Get in touch — open contact page"
                            >
                                Get in Touch
                            </Link>


                            <a
                                href={gmailComposeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={aboutPageStyles.secondaryButton}
                                aria-label={`Compose email to ${email} in Gmail`}
                            >
                                <svg
                                    className={aboutPageStyles.emailIcon}
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                    />
                                </svg>
                                E-Mail
                            </a>

                        </div>

                    </div>
                </div>
            </div>

        </div>
    )

}