const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
}

function reply(status: number, body: Record<string, unknown>) {
  return Response.json(body, { status, headers: cors })
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors })
  if (request.method !== "POST") return reply(405, { saved: false })

  const raw = await request.text()
  if (raw.length > 4096) return reply(413, { saved: false })

  let fields
  try {
    fields = JSON.parse(raw)
  } catch {
    return reply(400, { saved: false })
  }

  const field = (name: string) => typeof fields?.[name] === "string" ? fields[name].trim() : ""
  const submissionId = field("submission_id")
  const name = field("name")
  const email = field("email").toLowerCase()
  const enteredPhone = field("phone").replace(/[\s().-]/g, "")
  const phone = /^\+/.test(enteredPhone)
    ? enteredPhone
    : "+91" + enteredPhone.replace(/^0(?=\d{10}$)/, "")
  const experience = field("experience")
  if (field("website")) return reply(400, { saved: false })

  if (
    !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(submissionId) ||
    !name || name.length > 100 || !experience || experience.length > 80 ||
    email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    (!enteredPhone.startsWith("+") && !/^0?[1-9]\d{9}$/.test(enteredPhone)) ||
    !/^\+[1-9]\d{6,14}$/.test(phone)
  ) return reply(400, { saved: false })

  const url = Deno.env.get("SUPABASE_URL")
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")
  if (!url || !key) return reply(503, { saved: false })

  try {
    const saved = await fetch(url + "/rest/v1/masterclass_registrations?on_conflict=submission_id", {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
        Prefer: "resolution=ignore-duplicates,return=minimal",
      },
      body: JSON.stringify({ submission_id: submissionId, name, email, phone, experience }),
      signal: AbortSignal.timeout(10000),
    })
    if (!saved.ok) {
      console.error("Registration database response", saved.status)
      return reply(503, { saved: false })
    }
    return reply(200, { saved: true })
  } catch {
    return reply(503, { saved: false })
  }
})
