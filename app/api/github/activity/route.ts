import { NextResponse } from "next/server";

export async function GET() {
  const username = process.env.GITHUB_USERNAME;

  if (!username) {
    return NextResponse.json(
      {
        error: "GITHUB_USERNAME is missing",
      },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(
      `https://api.github.com/users/${username}/events/public?per_page=30`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      const errorText = await response.text();

      console.error(
        "GitHub API error:",
        response.status,
        errorText
      );

      return NextResponse.json(
        {
          error: "GitHub API request failed",
          status: response.status,
          details: errorText,
        },
        { status: response.status }
      );
    }

    const events = await response.json();

    return NextResponse.json({
      success: true,
      username,
      activities: events,
      lastUpdated: new Date().toISOString(),
    });
  } catch (error) {
    console.error(
      "GitHub fetch error:",
      error
    );

    return NextResponse.json(
      {
        error: "Failed to connect to GitHub",
        details:
          error instanceof Error
            ? error.message
            : "Unknown error",
      },
      { status: 500 }
    );
  }
}