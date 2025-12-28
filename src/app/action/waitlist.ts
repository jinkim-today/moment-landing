"use server";

import { z } from "zod";

const emailSchema = z.email();

export async function joinWaitlist(prevState: { success: boolean; message: string } | null, formData: FormData) {
  const email = formData.get("email") as string;

  const result = emailSchema.safeParse(email);
  if (!result.success) {
    return { success: false, message: "Invalid email" };
  }  
  
  const response = await fetch("https://connect.mailerlite.com/api/subscribers", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.MAILERLITE_API_KEY}`,
    },
    body: JSON.stringify({
      email: result.data,
      groups: [process.env.MAILERLITE_WAITLIST_GROUP_ID]
    }),
  });
  if (!response.ok) {
    return { success: false, message: "Failed to subscribe" };
  }
  return { success: true, message: "Thanks for joining!" };
}