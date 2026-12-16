import { useEffect, useState } from 'react';

/**
 * Checks whether a real PDF exists at `pdfPath` (e.g. /resume.pdf) so buttons
 * never trigger a broken download or serve index.html via SPA fallback.
 */
export function useResumeAvailability(pdfPath) {
  const [isAvailable, setIsAvailable] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    let active = true;

    async function checkPdf() {
      try {
        const response = await fetch(pdfPath, { method: 'HEAD' });
        const contentType = response.headers.get('content-type') || '';
        if (active) {
          setIsAvailable(response.ok && contentType.toLowerCase().includes('pdf'));
        }
      } catch {
        if (active) {
          setIsAvailable(false);
        }
      } finally {
        if (active) {
          setIsChecking(false);
        }
      }
    }

    checkPdf();
    return () => {
      active = false;
    };
  }, [pdfPath]);

  return { isAvailable, isChecking };
}
