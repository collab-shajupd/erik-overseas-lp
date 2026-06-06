import { NextResponse } from "next/server";

const EMAIL_REGEX = /\S+@\S+\.\S+/;

type FormType = "evaluation" | "assessment";

const REQUIRED_FIELDS: Record<FormType, string[]> = {
  evaluation: ["name", "email", "phone", "country", "visa"],
  assessment: [
    "name",
    "email",
    "phone",
    "education",
    "experience",
    "englishLevel",
    "destination",
    "visaType",
  ],
};

function validatePayload(formType: FormType, data: Record<string, string>) {
  const required = REQUIRED_FIELDS[formType];
  const missing = required.filter((field) => !data[field]?.trim());

  if (missing.length > 0) {
    return `Missing required fields: ${missing.join(", ")}`;
  }

  if (!EMAIL_REGEX.test(data.email)) {
    return "Invalid email format";
  }

  return null;
}

export async function POST(request: Request) {
  const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL;

  if (!scriptUrl) {
    console.error("GOOGLE_APPS_SCRIPT_URL is not configured");
    return NextResponse.json(
      { error: "Form submission is temporarily unavailable" },
      { status: 500 }
    );
  }

  let body: Record<string, string>;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const formType = body.formType as FormType;

  if (formType !== "evaluation" && formType !== "assessment") {
    return NextResponse.json({ error: "Invalid form type" }, { status: 400 });
  }

  const validationError = validatePayload(formType, body);

  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  try {
    const gasResponse = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      redirect: "follow",
    });

    const gasResult = await gasResponse.json();

    if (!gasResponse.ok || gasResult.status !== "success") {
      console.error("GAS submission failed:", gasResult);
      return NextResponse.json(
        { error: "Failed to save your submission. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("GAS request error:", error);
    return NextResponse.json(
      { error: "Failed to save your submission. Please try again." },
      { status: 502 }
    );
  }
}
