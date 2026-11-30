/**
 * Browser side of Salesforge page/UTM tracking. The layout's inline script stores the utm_* values of the FIRST
 * landing URL of the visit in sessionStorage ("sf-utm"), so they survive moving between pages. Forms sent by
 * JavaScript call salesforgeTracking() and add the result to their JSON; the server passes it to the sender.
 */
export type SalesforgeTracking = { page: { url: string; title: string }; utm: Record<string, string> };

/** Inline script for the layout <head>: remember the first landing page's UTM values for this visit. */
export const SALESFORGE_UTM_SCRIPT =
  "try{if(!sessionStorage.getItem('sf-utm')){var q=new URLSearchParams(location.search),u={};['source','medium','campaign','term','content'].forEach(function(k){var v=q.get('utm_'+k);if(v)u[k]=v.slice(0,200)});sessionStorage.setItem('sf-utm',JSON.stringify(u))}}catch(e){}";

export function salesforgeTracking(): SalesforgeTracking {
  let utm: Record<string, string> = {};
  try { utm = JSON.parse(sessionStorage.getItem("sf-utm") || "{}"); } catch {}
  return { page: { url: location.href, title: document.title }, utm };
}
