/* Where a visit comes from, and one count per visit. No cookies, no names, no addresses.
   The visit is remembered in this tab only, so moving between pages here is not counted twice.
   Open a page once with ?me to leave your own browser out, ?notme to count it again. */
const siteVisit = (() => {
  const API = "https://jxtpplhkmaggdwuyeyiw.supabase.co/rest/v1/", KEY = "sb_publishable__2OhNp1Uc7X8S8G_0NZnfw_Xwgv3DIC";
  const q = new URLSearchParams(location.search), test = q.has("counttest");
  let mine = false, old = null;
  try { if (q.has("me")) localStorage.setItem("nocount", "1"); if (q.has("notme")) localStorage.removeItem("nocount"); mine = localStorage.getItem("nocount") === "1"; } catch (e) {}
  if (!test && (location.hostname !== "xvarts.github.io" || mine || navigator.webdriver)) return null;
  let from = "";
  if (document.referrer) try { from = new URL(document.referrer).hostname.replace(/^www\./, ""); } catch (e) {}
  const inside = from === location.hostname.replace(/^www\./, "");
  let source = (q.get("utm_source") || "").toLowerCase().replace(/[^a-z0-9._-]/g, "");
  // Ad networks add their own click id to the link
  if (!/^ads-/.test(source)) source = q.has("gclid") || q.has("gbraid") || q.has("wbraid") ? "ads-google" : q.has("rdt_cid") ? "ads-reddit" : source;
  if (!source && !inside) source = from;
  source = source.slice(0, 80);
  try { if (inside && !source) old = JSON.parse(sessionStorage.getItem("visit") || "null"); } catch (e) {}
  const visit = old?.visit || crypto.randomUUID(), device = innerWidth < 760 ? "phone" : "computer";
  if (old) source = old.source || "";
  try { sessionStorage.setItem("visit", JSON.stringify({ visit, source })); } catch (e) {}
  const add = (table, row) => fetch(API + table, { method: "POST", keepalive: true, headers: { apikey: KEY, "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify(row) }).catch(() => {});
  const count = kind => add("site_events", { kind, visit, device, source: source || null });
  if (!old) count("visit");
  return { visit, device, source, add, count };
})();
