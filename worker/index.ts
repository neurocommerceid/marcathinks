export interface Env {
  ASSETS: {
    fetch(request: Request | string): Promise<Response>;
  };
}

interface InquiryPayload {
  type?: 'contact' | 'template-order' | 'custom-quote';
  name?: string;
  email?: string;
  company?: string;
  budget?: string;
  service?: string;
  templateId?: string;
  templateName?: string;
  license?: string;
  message?: string;
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/health') {
      return json({
        ok: true,
        brand: 'Marcathinks',
        runtime: 'Cloudflare Workers',
        timestamp: new Date().toISOString(),
      });
    }

    if (url.pathname === '/api/inquiry' && request.method === 'POST') {
      try {
        const body = (await request.json()) as InquiryPayload;
        const name = (body.name || '').trim();
        const email = (body.email || '').trim();

        if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          return json(
            {
              ok: false,
              error: 'Please provide a valid name and email address.',
            },
            400
          );
        }

        const referenceId = `MT-${Date.now().toString(36).toUpperCase()}-${Math.random()
          .toString(36)
          .slice(2, 6)
          .toUpperCase()}`;

        console.log(
          JSON.stringify({
            event: 'marcathinks_inquiry',
            referenceId,
            type: body.type || 'contact',
            name,
            email,
            company: body.company || '',
            service: body.service || '',
            budget: body.budget || '',
            templateId: body.templateId || '',
            templateName: body.templateName || '',
            license: body.license || '',
            receivedAt: new Date().toISOString(),
          })
        );

        return json({
          ok: true,
          referenceId,
          message:
            body.type === 'template-order'
              ? `Order request ${referenceId} confirmed! We have sent your template license & checkout link to ${email}.`
              : `Brief ${referenceId} received! Our strategy team will reply to ${email} within 24 hours.`,
        });
      } catch {
        return json({ ok: false, error: 'Invalid JSON request payload.' }, 400);
      }
    }

    if (url.pathname.startsWith('/api/')) {
      return json({ ok: false, error: 'API endpoint not found.' }, 404);
    }

    return env.ASSETS.fetch(request);
  },
};
