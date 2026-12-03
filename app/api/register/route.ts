import { NextResponse } from "next/server";

// Stub: validates input and returns. Replace the TODO with a database insert
// (status "PENDING") and a verification email to the department admin.
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const required = ["name", "email", "dept", "degree", "enrol", "year"];
  if (!body || required.some(k => !String(body[k] ?? "").trim())) {
    return NextResponse.json({ message: "Please fill in all required fields." }, { status: 400 });
  }
  if (!/^\S+@\S+\.\S+$/.test(body.email)) {
    return NextResponse.json({ message: "Enter a valid email address." }, { status: 400 });
  }
  // TODO: prisma.user.create({ data: { ...body, status: "PENDING" } })
  return NextResponse.json({ message: "Registration received. Your department will verify your details and email you once your profile is active." });
}
