/**
 * Cloudflare Pages Function: POST /api/contact
 * Receives the contact form and e-mails it to CONTACT_TO via Resend
 * (https://resend.com). Settings (Cloudflare Pages → Settings → Variables):
 *   RESEND_API_KEY  secret, required
 *   CONTACT_TO      default info@ptchgroup.cz
 *   CONTACT_FROM    default "Web Parqline <web@pt-ch.cz>" (domain verified in Resend)
 * Answers JSON to the page script; without JavaScript it redirects to the
 * thank-you page.
 */
const LIMITS = { name: 100, company: 150, email: 200, subject: 150, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const THANKS = { cs: '/dekujeme/', en: '/en/thank-you/' };
const FAIL = {
  cs: 'Zprávu se nepodařilo odeslat. Vraťte se prosím zpět a zkuste to znovu.',
  en: 'Your message could not be sent. Please go back and try again.',
};

export async function onRequestPost({ request, env }) {
  const json = (request.headers.get('accept') || '').includes('application/json');
  let form;
  try {
    form = await request.formData();
  } catch {
    return reply(request, json, 'cs', false, 'invalid');
  }
  const get = (k) => String(form.get(k) ?? '').trim();
  const lang = get('lang') === 'en' ? 'en' : 'cs';

  // Spam traps: hidden field filled in, or sent faster than a person can type.
  const started = Number(get('t'));
  if (get('website') || (started && Date.now() - started < 3000)) return reply(request, json, lang, true);

  const data = {
    name: get('name'),
    company: get('company'),
    email: get('email'),
    subject: get('subject').replace(/[\r\n]+/g, ' '),
    message: get('message'),
  };
  const tooLong = Object.entries(LIMITS).some(([k, max]) => data[k].length > max);
  if (!data.name || !data.message || !EMAIL_RE.test(data.email) || tooLong) {
    return reply(request, json, lang, false, 'invalid');
  }
  if (!env.RESEND_API_KEY) {
    console.error('contact: RESEND_API_KEY is not set');
    return reply(request, json, lang, false, 'send');
  }

  const head = [
    `Jméno: ${data.name}`,
    `Firma: ${data.company || '–'}`,
    `E-mail: ${data.email}`,
    ...(data.subject ? [`Téma: ${data.subject}`] : []),
    `Jazyk webu: ${lang}`,
  ];
  const text = `${head.join('\n')}\n\n${data.message}`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.CONTACT_FROM || 'Web Parqline <web@pt-ch.cz>',
      to: [env.CONTACT_TO || 'info@ptchgroup.cz'],
      reply_to: data.email,
      subject: `Zpráva z webu${data.subject ? `: ${data.subject}` : ''} – ${data.name}`,
      text,
    }),
  });
  if (!res.ok) {
    console.error('contact: Resend error', res.status, await res.text());
    return reply(request, json, lang, false, 'send');
  }
  return reply(request, json, lang, true);
}

function reply(request, json, lang, ok, error) {
  if (json) {
    return new Response(JSON.stringify(ok ? { ok } : { ok, error }), {
      status: ok ? 200 : error === 'invalid' ? 400 : 502,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  if (ok) return Response.redirect(new URL(THANKS[lang], request.url).href, 303);
  return new Response(`<!doctype html><meta charset="utf-8"><title>Parqline</title><p>${FAIL[lang]}</p>`, {
    status: 400,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
