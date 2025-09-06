import { Webhook } from "svix";
import { headers } from "next/headers";

export async function POST(req: Request) {
  const payload = await req.json();
  const hdrs = await headers();

  const wh = new Webhook(process.env.CLERK_WEBHOOK_SECRET!);

  try {
    // Convert ReadonlyHeaders to a plain object
    const headersObj: Record<string, string> = {};
    hdrs.forEach((value, key) => {
      headersObj[key] = value;
    });
    
    const evt = wh.verify(JSON.stringify(payload), headersObj) as any;

    if (evt.type === "user.created") {
      const clerkUser = evt.data;

      console.log("Creating user in Auth Service:", {
        clerkUserId: clerkUser.id,
        email: clerkUser.email_addresses[0]?.email_address,
        name: `${clerkUser.first_name || ""} ${clerkUser.last_name || ""}`.trim(),
        imageUrl: clerkUser.image_url,
      });

      const response = await fetch(`${process.env.AUTH_SERVICE_URL}/internal/users/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clerkUserId: clerkUser.id,
          email: clerkUser.email_addresses[0]?.email_address,
          name: `${clerkUser.first_name || ""} ${clerkUser.last_name || ""}`.trim(),
          imageUrl: clerkUser.image_url,
        }),
      });

      if (!response.ok) {
        console.error("Failed to create user in Auth Service:", response.status, response.statusText);
        return new Response("Failed to create user", { status: 500 });
      }

      const createdUser = await response.json();
      console.log("User created successfully:", createdUser);
    }
  } catch (err) {
    console.error("Webhook error:", err);
    return new Response("Invalid webhook", { status: 400 });
  }

  return new Response("ok", { status: 200 });
}
