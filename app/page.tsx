"use client"

import React, { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { homePageStyles, spotlightStyles } from "@/public/dummyStyles";
import { Spotlight } from "../app/component/ui/Spotlight";
import { Cover } from "./component/ui/cover";
import { PointerHighlight } from "./component/ui/pointer-highlight";


export default function HomePage(): React.ReactElement {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((e) => {
        console.log("Autoplay prevented", e);
      })
    }
  }, []);
  return (
    <>
      <div className={homePageStyles.container}>
        <div className={cn(
          homePageStyles.backgroundGrid.wrapper,
          homePageStyles.backgroundGrid.pattern
        )} />

        <Spotlight
          className={spotlightStyles.position}
          fill="white"
        />
        <div className={homePageStyles.gradientOverlay} />

        <section className={homePageStyles.heroSection}>

          <div className="relative">
            <h1 className={homePageStyles.h1}>
              Hey, I&apos;m{" "}

              <span className={homePageStyles.spanWithMargin}>
                <Cover>Glory Opeoluwa</Cover>
              </span>
            </h1>
            <h2 className={homePageStyles.h2}>
              Full Stack {" "}
              <span className={homePageStyles.spanInline}>
                <PointerHighlight>
                  Engineer
                </PointerHighlight>
              </span>
            </h2>

            <div className="mb-6">
              <div className={homePageStyles.calloutCard.wrapper}>
                <div className={homePageStyles.calloutCard.innerContainer}>
                  <div className={homePageStyles.calloutCard.textContainer}>
                    <svg

                      className={homePageStyles.calloutCard.icon}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      aria-hidden

                    >
                      <path d="M3 1219-9 9 9" strokeWidth="1.2" />


                    </svg>
                  </div>


                  <div className={homePageStyles.calloutCard.text}>
                    Message Me on WhatsApp
                  </div>

                  <button
                    type="button"
                    aria-label="Message me on WhatsApp"
                    className={homePageStyles.calloutCard.button}
                    onClick={() => window.open("https://wa.me/+2349061273901", "_blank")}
                  >
                    Chat with Me
                  </button>
                  {/* <div className={homePageStyles.calloutCard.text}>
                      Connect With me on X

                    </div>

                  </div>
                  <button
                    type='button'
                    aria-label="Follow On X"
                    className={homePageStyles.calloutCard.button}
                  >
                    Follow

                  </button> */}

                </div>

              </div>

            </div>
            <p className={homePageStyles.paragraph}>
              I turn ideas into functional digital products (<em>quickly</em>) As a
              full-stack software engineer building modern, scalable web experiences. Over
              the past 4 years, I have worked across the frontend and backend, turning
              concepts into real products and continuously exploring AI, automation, and
              emerging technologies.
            </p>
            <article className={homePageStyles.article.wrapper}>
              <div className={homePageStyles.article.videoContainer}>
                <video

                  ref={videoRef}
                  className={homePageStyles.article.video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  disablePictureInPicture
                  disableRemotePlayback
                  style={homePageStyles.article.videoStyles}
                >
                  {/* <source src="/homevideo.webm" type="video/webm">
                    Your brower does not support
                  </source> */}

                </video>

              </div>
              <div className={homePageStyles.article.content}>
                <div className={homePageStyles.article.header}>
                  <svg className={homePageStyles.article.headerIcon} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                  <span>
                    Featured Work
                  </span>
                </div>
                <h3 className={homePageStyles.article.title}>
                  Shipped, Stumbled, and Learned the Hard Way
                </h3>
                <p className={homePageStyles.article.description}>
                  A candid reflection on the things I’ve built, the
                  signals I missed, the uncomfortable lessons I’ve
                  learned, and the moments
                  that challenged me to rethink how I work, build, and grow.

                </p>
                <div className={homePageStyles.article.linkContainer}>
                  <Link
                    href="/projects"
                    className={homePageStyles.article.link}
                  >
                    <span> See My Works</span>
                    <svg className={homePageStyles.article.linkIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </Link>

                </div>

              </div>

            </article>

          </div>

        </section>



      </div>

    </>
  )
}