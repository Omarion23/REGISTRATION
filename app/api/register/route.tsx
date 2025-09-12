import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { firstName, surname, email, password } = body;

    if (!firstName || !surname || !email || !password) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    // Here you would save to a database (MongoDB, PostgreSQL, etc.)
    // For now, just log it
    console.log("New User Registered:", body);

    return NextResponse.json(
      { message: "User registered successfully", user: body },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
