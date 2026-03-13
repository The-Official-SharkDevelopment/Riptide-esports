import { NextResponse } from "next/server";

// This is a placeholder endpoint so the DiscordSection component
// can request basic server info without breaking build/deploy.
// You can later connect this to the Discord API using a bot token
// and the DISCORD_SERVER_ID environment variable.

export async function GET() {
  return NextResponse.json(
    {
      approximate_member_count: null,
    },
    { status: 200 },
  );
}

