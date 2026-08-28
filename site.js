/* ============================================================
   Watertown Post 121 — shared site script
   ------------------------------------------------------------
   EDIT YOUR LINKS IN ONE PLACE: change the values in SITE_CONFIG
   below and every page (header, footer, buttons) updates.
   ============================================================ */

const SITE_CONFIG = {
  // --- Social media accounts (paste your real page URLs here) ---
  facebook:  "https://www.facebook.com/WatertownPost121Baseball",   // TODO: confirm exact page URL
  instagram: "https://www.instagram.com/watertownpost121baseball",  // TODO: confirm exact handle

  // --- Payments ---
  venmo: "https://venmo.com/u/WTAmericanLegion",

  // --- Contacts ---
  coordinatorName: "Howie Gilles",
  coordinatorPhone: "952-452-4674",
  housingName: "Nikki Mead",
  housingPhone: "952-240-2150",
  mailingAddress: "PO Box 286, Watertown, MN 55388",

  // --- Official American Legion team pages ---
  legionSeniorPage: "https://register.legion.org/baseball/teams/2026/mn/99138",
  legionJuniorPage: "https://register.legion.org/baseball/teams/2026/mn/3023038",
};

// Apply config to every element tagged with data-link="<key>"
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-link]").forEach((el) => {
    const key = el.getAttribute("data-link");
    if (SITE_CONFIG[key]) {
      el.setAttribute("href", SITE_CONFIG[key]);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    }
  });

  // Phone links
  document.querySelectorAll("[data-tel]").forEach((el) => {
    const key = el.getAttribute("data-tel");
    if (SITE_CONFIG[key]) el.setAttribute("href", "tel:+1" + SITE_CONFIG[key].replace(/\D/g, ""));
  });

  // SMS links
  document.querySelectorAll("[data-sms]").forEach((el) => {
    const key = el.getAttribute("data-sms");
    if (SITE_CONFIG[key]) el.setAttribute("href", "sms:+1" + SITE_CONFIG[key].replace(/\D/g, ""));
  });

  // Mobile nav toggle
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
  }

  // Highlight active nav item
  const here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".site-nav a").forEach((a) => {
    if (a.getAttribute("href") === here) a.classList.add("active");
  });
});
