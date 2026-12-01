// functions/api/contact.js
// Receives the contact form and saves it to Supabase "contact_messages".

export async function onRequestPost({ request, env }) {
  let form;
  try {
    form = await request.formData();
  } catch {
    return new Response("Bad request", { status: 400 });
  }

  const name = String(form.get("name") || "").slice(0, 200);
  const email = String(form.get("email") || "").slice(0, 200);
  const phone = String(form.get("subject") || "").slice(0, 50);
  const message = String(form.get("message") || "").slice(0, 5000);

  if (!name || !email || !message) {
    return new Response("Please fill in every field.", { status: 400 });
  }

  const headers = {
    apikey: env.SUPABASE_SERVICE_KEY,
    ...(env.SUPABASE_SERVICE_KEY.startsWith("eyJ")
      ? { Authorization: `Bearer ${env.SUPABASE_SERVICE_KEY}` }
      : {}),
    "Content-Type": "application/json",
    Prefer: "return=minimal",
  };

  const res = await fetch(`${env.SUPABASE_URL}/rest/v1/contact_messages`, {
    method: "POST",
    headers,
    body: JSON.stringify({ name, email, phone, message }),
  });

  if (!res.ok) {
    return new Response("Could not save your message.", { status: 500 });
  }
  return new Response("OK", { status: 200 });
}