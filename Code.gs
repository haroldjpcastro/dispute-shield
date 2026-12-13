/**
 * DisputeShield — Chargeback & Visa CE 3.0 Evidence Packet Builder
 * Google Apps Script Web App
 *
 * Serves the 100% browser-local Zero-Trust evidence builder UI via HtmlService.
 * All CSV parsing, CE 3.0 matching, ROI triage, and PDF generation run client-side.
 */

function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('DisputeShield — Chargeback & CE 3.0 Evidence Packet Builder')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
