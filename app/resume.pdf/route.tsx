import { renderToBuffer } from '@react-pdf/renderer';

import ResumePdf from '@/components/resume/ResumePdf';

// Built once at build time from data/resumeData.ts and served as a static file.
export const dynamic = 'force-static';

export async function GET() {
  const pdf = await renderToBuffer(<ResumePdf />);

  return new Response(new Uint8Array(pdf), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'inline; filename="Pavitra_Behre_Resume.pdf"',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
