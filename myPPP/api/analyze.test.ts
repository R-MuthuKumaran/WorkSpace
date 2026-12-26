import type { VercelRequest, VercelResponse } from '@vercel/node';
import { afterEach, describe, expect, it, vi } from 'vitest';
import handler from './analyze';

function createMockRes() {
  const res: {
    statusCode: number;
    body: unknown;
    status: (code: number) => typeof res;
    json: (data: unknown) => typeof res;
  } = {
    statusCode: 200,
    body: null,
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    json(data: unknown) {
      this.body = data;
      return this;
    },
  };
  return res;
}

describe('POST /api/analyze', () => {
  const originalKey = process.env.GEMINI_API_KEY;

  afterEach(() => {
    process.env.GEMINI_API_KEY = originalKey;
    vi.restoreAllMocks();
  });

  it('returns 405 for non-POST requests', async () => {
    const req = { method: 'GET' } as VercelRequest;
    const res = createMockRes();
    await handler(req, res as unknown as VercelResponse);
    expect(res.statusCode).toBe(405);
  });

  it('returns 500 when GEMINI_API_KEY is missing', async () => {
    delete process.env.GEMINI_API_KEY;
    const req = {
      method: 'POST',
      body: { brief_text: 'Need a landing page' },
    } as VercelRequest;
    const res = createMockRes();
    await handler(req, res as unknown as VercelResponse);
    expect(res.statusCode).toBe(500);
  });

  it('returns 400 when brief_text is empty or too long', async () => {
    process.env.GEMINI_API_KEY = 'test-key';

    const emptyReq = {
      method: 'POST',
      body: { brief_text: '   ' },
    } as VercelRequest;
    const emptyRes = createMockRes();
    await handler(emptyReq, emptyRes as unknown as VercelResponse);
    expect(emptyRes.statusCode).toBe(400);

    const longReq = {
      method: 'POST',
      body: { brief_text: 'a'.repeat(15001) },
    } as VercelRequest;
    const longRes = createMockRes();
    await handler(longReq, longRes as unknown as VercelResponse);
    expect(longRes.statusCode).toBe(400);
  });

  it('returns 200 with structured analysis when Gemini responds validly', async () => {
    process.env.GEMINI_API_KEY = 'test-key';
    const mockAnalysis = {
      project_title: 'Acme — Landing Page',
      client_name: 'Acme',
      overview_summary: 'Landing page for Acme.',
      requirements: [],
      ambiguities: [],
      recommendations: [],
    };

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          candidates: [
            { content: { parts: [{ text: JSON.stringify(mockAnalysis) }] } },
          ],
        }),
      })
    );

    const req = {
      method: 'POST',
      body: { brief_text: 'Build a landing page for Acme.', project_type: 'landing_page' },
    } as VercelRequest;
    const res = createMockRes();
    await handler(req, res as unknown as VercelResponse);

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual(mockAnalysis);
  });
});
