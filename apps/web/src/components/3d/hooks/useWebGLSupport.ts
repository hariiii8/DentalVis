// apps/web/src/components/3d/hooks/useWebGLSupport.ts
// Detects WebGL2 / WebGL1 capability cleanly and caches per-session to prevent GPU context churn.

'use client';

import { useState, useEffect } from 'react';

export interface WebGLSupportResult {
  isSupported: boolean;
  version: 'webgl2' | 'webgl' | null;
  rendererName: string | null;
  errorReason: string | null;
  isChecking: boolean;
}

let cachedSupport: WebGLSupportResult | null = null;

function detectWebGLSupport(): WebGLSupportResult {
  if (cachedSupport) return cachedSupport;

  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return {
      isSupported: false,
      version: null,
      rendererName: null,
      errorReason: 'Server-side rendering',
      isChecking: false,
    };
  }

  try {
    const canvas = document.createElement('canvas');

    let gl: WebGLRenderingContext | WebGL2RenderingContext | null =
      canvas.getContext('webgl2');
    let version: 'webgl2' | 'webgl' | null = 'webgl2';

    if (!gl) {
      gl = (canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null;
      version = gl ? 'webgl' : null;
    }

    if (!gl) {
      const unsupported: WebGLSupportResult = {
        isSupported: false,
        version: null,
        rendererName: null,
        errorReason: 'WebGL context not supported by hardware or disabled in browser.',
        isChecking: false,
      };
      return unsupported;
    }

    let rendererName = 'Standard GPU';
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      rendererName = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || rendererName;
    }

    const loseContext = gl.getExtension('WEBGL_lose_context');
    if (loseContext) {
      loseContext.loseContext();
    }

    cachedSupport = {
      isSupported: true,
      version,
      rendererName,
      errorReason: null,
      isChecking: false,
    };
    return cachedSupport;
  } catch (err) {
    return {
      isSupported: false,
      version: null,
      rendererName: null,
      errorReason: err instanceof Error ? err.message : 'Unknown WebGL failure',
      isChecking: false,
    };
  }
}

export function useWebGLSupport(): WebGLSupportResult {
  const [result, setResult] = useState<WebGLSupportResult>(() =>
    cachedSupport || {
      isSupported: false,
      version: null,
      rendererName: null,
      errorReason: null,
      isChecking: true,
    }
  );

  useEffect(() => {
    setResult(detectWebGLSupport());
  }, []);

  return result;
}
