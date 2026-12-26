import type { VercelRequest, VercelResponse } from '@vercel/node';

const MAX_BRIEF_LENGTH = 15000;

const RESPONSE_SCHEMA = {
  type: 'OBJECT',
  required: [
    'project_title',
    'client_name',
    'overview_summary',
    'requirements',
    'ambiguities',
    'recommendations',
  ],
  properties: {
    project_title: { type: 'STRING' },
    client_name: { type: 'STRING' },
    overview_summary: { type: 'STRING' },
    requirements: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        required: [
          'id',
          'title',
          'description',
          'explicitness',
          'type',
          'source_quote',
          'estimated_hours',
        ],
        properties: {
          id: { type: 'STRING' },
          title: { type: 'STRING' },
          description: { type: 'STRING' },
          explicitness: { type: 'STRING', enum: ['direct', 'indirect'] },
          type: { type: 'STRING', enum: ['tangible', 'intangible'] },
          source_quote: { type: 'STRING' },
          estimated_hours: { type: 'NUMBER' },
        },
      },
    },
    ambiguities: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        required: [
          'id',
          'gap_title',
          'risk_note',
          'question_to_ask',
          'suggested_assumption',
          'source_quote',
          'severity',
        ],
        properties: {
          id: { type: 'STRING' },
          gap_title: { type: 'STRING' },
          risk_note: { type: 'STRING' },
          question_to_ask: { type: 'STRING' },
          suggested_assumption: { type: 'STRING' },
          source_quote: { type: 'STRING' },
          severity: { type: 'STRING', enum: ['high', 'medium', 'low'] },
        },
      },
    },
    recommendations: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        required: ['id', 'title', 'category', 'client_value', 'estimated_hours'],
        properties: {
          id: { type: 'STRING' },
          title: { type: 'STRING' },
          category: {
            type: 'STRING',
            enum: [
              'Conversion',
              'Trust',
              'Retention',
              'SEO',
              'Operations',
              'UX',
              'Performance',
              'Branding',
            ],
          },
          client_value: { type: 'STRING' },
          estimated_hours: { type: 'NUMBER' },
        },
      },
    },
  },
};

const SYSTEM_PROMPT = `You are a senior freelance web design strategist helping a solo designer turn raw client discovery notes into a scope-proof Landing Page proposal.
Analyze the client brief and return structured JSON matching the exact schema:
- project_title: concise title ending with "— Landing Page"
- client_name: client or brand name
- overview_summary: 1-2 sentence executive summary of the landing page goal
- requirements: 3 to 6 concrete deliverables. Tag explicitness ("direct" if explicitly requested, "indirect" if implied/needed for quality) and type ("tangible" for UI/features, "intangible" for feel/tone/aesthetic). Include a short verbatim source_quote from the brief and realistic positive estimated_hours.
- ambiguities: 2 to 4 scope risks or missing decisions. Provide a clear gap_title, risk_note, question_to_ask, safe default suggested_assumption, source_quote, and severity ("high" | "medium" | "low").
- recommendations: 2 to 3 optional value-add upgrades (not in core scope) with category, client_value, and realistic positive estimated_hours.
Never include prices or currency—only estimated_hours.`;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    return res.status(500).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
  }

  const { brief_text, project_type } = (req.body ?? {}) as {
    brief_text?: unknown;
    project_type?: unknown;
  };

  if (typeof brief_text !== 'string' || !brief_text.trim()) {
    return res.status(400).json({ error: 'brief_text is required.' });
  }

  if (brief_text.length > MAX_BRIEF_LENGTH) {
    return res.status(400).json({
      error: `brief_text exceeds maximum length of ${MAX_BRIEF_LENGTH} characters.`,
    });
  }

  const normalizedType = typeof project_type === 'string' ? project_type : 'landing_page';

  try {
    const models = [
      'gemini-2.5-flash',
      'gemini-2.0-flash',
      'gemini-flash-latest',
      'gemini-1.5-flash',
    ];
    let geminiRes: Response | null = null;
    let errText = '';

    for (const model of models) {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
        apiKey
      )}`;

      geminiRes = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: SYSTEM_PROMPT }],
          },
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: `Project Type: ${normalizedType}\n\nClient Brief:\n${brief_text.trim()}`,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: 'application/json',
            responseSchema: RESPONSE_SCHEMA,
          },
        }),
      });

      if (geminiRes.ok) break;
      errText = await geminiRes.text();
      if (geminiRes.status !== 404) break;
    }

    if (!geminiRes || !geminiRes.ok) {
      return res.status(502).json({
        error: 'Gemini API request failed.',
        details: errText.slice(0, 400),
      });
    }

    const payload = (await geminiRes.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const rawText = payload.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      return res.status(502).json({ error: 'Empty response from Gemini API.' });
    }

    const parsed = JSON.parse(rawText);

    if (
      !parsed ||
      typeof parsed.project_title !== 'string' ||
      !Array.isArray(parsed.requirements) ||
      !Array.isArray(parsed.ambiguities) ||
      !Array.isArray(parsed.recommendations)
    ) {
      return res.status(502).json({ error: 'AI response did not match the expected schema.' });
    }

    return res.status(200).json(parsed);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected server error';
    return res.status(500).json({ error: message });
  }
}
