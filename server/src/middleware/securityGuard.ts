import { Request, Response, NextFunction } from 'express';
import helmet from 'helmet';

/**
 * Configures base HTTP security headers via Helmet.
 * Note: CSP and COEP are disabled to accommodate local React HMR.
 */
export const securityHeaders = helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false
});

/**
 * Recursively or flatly sanitizes an object payload to prevent XSS and SQL injection.
 * @param {any} payload - The strictly typed or unmarshalled JSON payload from the request body/query.
 * @returns {any} A sanitized version of the payload, or an empty object if a critical signature is detected.
 */
const sanitizePayload = (payload: any): any => {
  if (!payload || typeof payload !== 'object') return payload;
  
  try {
    // Convert the entire object to a flat string
    let jsonString = JSON.stringify(payload);
    
    // 1. Strip basic HTML tags (XSS mitigation)
    jsonString = jsonString.replace(/<[^>]*>?/gm, '');
    
    // 2. SQL Injection pattern block
    const sqlRegex = /(\b(SELECT|UPDATE|DELETE|INSERT|DROP|ALTER|CREATE)\b)|(--\s)|\b(OR|AND)\b\s+\d+=\d+/i;
    if (sqlRegex.test(jsonString)) {
       console.warn(`[SECURITY GUARD] Blocked potential SQL/XSS Injection matched payload`);
       return {}; // Wipe the payload entirely if we detect an attack signature
    }
    
    return JSON.parse(jsonString);
  } catch (e) {
    return payload; // Fallback safely if parsing fails
  }
};

/**
 * Global application middleware array to enforce XSS and SQLi protection 
 * across all inbound request bodies, queries, and parameters.
 */
export const securityGuard = [
  (req: Request, res: Response, next: NextFunction) => {
    if (req.body) req.body = sanitizePayload(req.body);
    if (req.query) req.query = sanitizePayload(req.query);
    if (req.params) req.params = sanitizePayload(req.params);
    next();
  }
];
