/* Professionals directory — sample data observed on the public directory page.
   Front-end only: "Contact" leads to the login page, as on the original. */
(function () {
  "use strict";

  var PROFESSIONALS = [
    { name: "Fejiro Enemodia", location: "Abuja, FCT", state: "FCT", specs: ["Family"], rating: 5.0, reviews: 1, price: "₦15,000/hr", premium: false, available: true, firm: "firm" },
    { name: "Chinedu Eze", location: "Abuja, FCT", state: "FCT", specs: ["Property Law"], rating: 0.0, reviews: 0, price: "", premium: false, available: true, firm: "solo" },
    { name: "Fatima Adeleke", location: "Ikeja, Lagos", state: "Lagos", specs: ["Family Law"], rating: 0.0, reviews: 0, price: "", premium: false, available: true, firm: "firm" },
    { name: "Adebayo Okafor", location: "Lagos, Lagos", state: "Lagos", specs: ["Corporate & Commercial Law"], rating: 0.0, reviews: 0, price: "", premium: false, available: false, firm: "firm" },
    { name: "Rosemary Ikang", location: "Lagos, Lagos", state: "Lagos", specs: ["Energy", "Corporate", "Commercial"], rating: 0.0, reviews: 0, price: "", premium: false, available: true, firm: "firm" },
    { name: "Moses Enema", location: "Dopemu/Ikeja, Lagos", state: "Lagos", specs: ["Property Law", "Family Law"], rating: 0.0, reviews: 0, price: "₦50,000/hr", premium: false, available: true, firm: "solo" },
    { name: "Kwame Ugoji", location: "Lagos, Lagos", state: "Lagos", specs: ["Corporate & Commercial Advisory", "Mergers & Acquisitions", "Energy"], rating: 0.0, reviews: 0, price: "₦100,000/hr", premium: false, available: true, firm: "firm" },
    { name: "Omoshalewa Awomodu", location: "Surulere, Lagos", state: "Lagos", specs: ["Corporate Law", "Real Estate Law", "Governance"], rating: 0.0, reviews: 0, price: "", premium: false, available: false, firm: "firm" },
    { name: "Omobola Adekola", location: "Lagos, Lagos", state: "Lagos", specs: ["International Trade", "Corporate", "Mergers & Acquisitions"], rating: 0.0, reviews: 0, price: "", premium: false, available: true, firm: "firm" },
    { name: "Isioma Okonkwo", location: "Lekki, Lagos", state: "Lagos", specs: ["Corporate Commercial", "Property", "Oil and Gas"], rating: 0.0, reviews: 0, price: "₦15,000/hr", premium: false, available: true, firm: "solo" },
    { name: "Adejumoke Ajala", location: "Lagos, Lagos", state: "Lagos", specs: ["Telecommunications Law", "Corporate Law", "Company Secretary"], rating: 0.0, reviews: 0, price: "₦15,000/hr", premium: false, available: true, firm: "firm" },
    /* Remaining named profiles from the live directory (location/specializations not shown there) */
    { name: "Olaolu Bamigboye", location: "", state: "", specs: [], rating: 0.0, reviews: 0, price: "", premium: false, available: false, firm: "" },
    { name: "Deji Adebambo", location: "", state: "", specs: [], rating: 0.0, reviews: 0, price: "", premium: false, available: false, firm: "" },
    { name: "Abiola Oladele", location: "", state: "", specs: [], rating: 0.0, reviews: 0, price: "", premium: false, available: false, firm: "" },
    { name: "Olaide Awoyera", location: "", state: "", specs: [], rating: 0.0, reviews: 0, price: "", premium: false, available: false, firm: "" },
    { name: "George Ifeonyemetalu", location: "", state: "", specs: [], rating: 0.0, reviews: 0, price: "", premium: false, available: false, firm: "" },
    { name: "Olaoluwa Ajala", location: "", state: "", specs: [], rating: 0.0, reviews: 0, price: "", premium: false, available: false, firm: "" },
    { name: "Jared Mballo", location: "", state: "", specs: [], rating: 0.0, reviews: 0, price: "", premium: false, available: false, firm: "" }
  ];

  var SPECIALIZATIONS = [
    "Corporate & Commercial Law", "Mergers & Acquisitions", "Banking & Finance", "Capital Markets",
    "Private Equity & Venture Capital", "Technology Law", "Data Protection & Privacy", "Artificial Intelligence (AI) Law",
    "FinTech Law", "Intellectual Property", "Trademarks", "Copyright", "Patent Law", "Telecommunications",
    "Media & Entertainment", "Employment & Labour Law", "Immigration Law", "Tax Law", "Competition & Antitrust",
    "Regulatory & Compliance", "Energy & Power", "Oil & Gas", "Mining Law", "Infrastructure & PPP",
    "Construction Law", "Real Estate & Property", "Environmental Law", "Maritime & Shipping", "Aviation Law",
    "Insurance Law", "Litigation", "Arbitration", "Mediation", "Debt Recovery", "Insolvency & Restructuring",
    "Criminal Defence", "Family Law", "Divorce & Matrimonial", "Child & Adoption Law",
    "Wills, Probate & Estate Planning", "Trusts & Wealth Management", "Human Rights Law", "NGO & Non-Profit Law",
    "Public Procurement", "Government Relations & Public Sector", "Fractional General Counsel"
  ];

  var STATES = [
    "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River",
    "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano",
    "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo",
    "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara"
  ];

  var grid = document.getElementById("pro-grid");
  var empty = document.getElementById("empty-state");
  var count = document.getElementById("results-count");
  if (!grid) return;

  function fillSelect(id, values) {
    var sel = document.getElementById(id);
    values.forEach(function (v) {
      var o = document.createElement("option");
      o.value = v; o.textContent = v;
      sel.appendChild(o);
    });
  }
  fillSelect("f-spec", SPECIALIZATIONS);
  fillSelect("f-state", STATES);

  function initials(name) {
    return name.split(" ").filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase();
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function card(p) {
    var tags = p.specs.map(function (s) { return '<span class="tag">' + esc(s) + "</span>"; }).join("");
    var premium = p.premium ? '<span class="badge badge-premium">Premium</span>' : "";
    var price = p.price ? '<span class="pro-price">' + esc(p.price) + "</span>" : "";
    return (
      '<article class="pro-card">' +
      '<div class="pro-top">' +
      '<div class="avatar" aria-hidden="true">' + esc(initials(p.name)) + "</div>" +
      "<div>" +
      '<div class="pro-name">' + esc(p.name) + "</div>" +
      '<div class="badges"><span class="badge badge-verified">Verified</span><span class="badge badge-legal">Legal</span>' + premium + "</div>" +
      '<div class="pro-location">' + esc(p.location || "Location not specified") + "</div>" +
      "</div></div>" +
      '<div class="pro-tags">' + tags + "</div>" +
      '<div class="pro-meta">' +
      '<span class="rating"><span class="star">★</span> <strong>' + p.rating.toFixed(1) + "</strong> (" + p.reviews + ")</span>" +
      price +
      '<a class="btn-contact" href="../login/">Contact</a>' +
      "</div></article>"
    );
  }

  function specMatches(p, want) {
    if (!want) return true;
    var w = want.toLowerCase();
    return p.specs.some(function (s) {
      var sl = s.toLowerCase();
      return sl.indexOf(w) !== -1 || w.indexOf(sl) !== -1;
    });
  }

  function render() {
    var spec = document.getElementById("f-spec").value;
    var state = document.getElementById("f-state").value;
    var avail = document.getElementById("f-avail").value;
    var firm = document.getElementById("f-firm").value;
    var q = document.getElementById("f-search").value.trim().toLowerCase();
    var sort = document.getElementById("f-sort").value;

    var list = PROFESSIONALS.filter(function (p) {
      if (!specMatches(p, spec)) return false;
      if (state && p.state !== state) return false;
      if (avail === "now" && !p.available) return false;
      if (firm && p.firm !== firm) return false;
      if (q && (p.name + " " + p.location + " " + p.specs.join(" ")).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });

    list.sort(function (a, b) {
      if (sort === "name") return a.name.localeCompare(b.name);
      return b.rating - a.rating;
    });

    grid.innerHTML = list.map(card).join("");
    empty.hidden = list.length > 0;
    count.innerHTML = "<strong>" + list.length + "</strong> professionals found";
  }

  ["f-spec", "f-state", "f-avail", "f-firm", "f-sort"].forEach(function (id) {
    document.getElementById(id).addEventListener("change", render);
  });
  document.getElementById("f-search").addEventListener("input", render);
  document.getElementById("f-reset").addEventListener("click", function () {
    document.getElementById("f-spec").value = "";
    document.getElementById("f-state").value = "";
    document.getElementById("f-avail").value = "";
    document.getElementById("f-firm").value = "";
    document.getElementById("f-search").value = "";
    document.getElementById("f-sort").value = "rating";
    render();
  });

  /* Deep-link support: ?q=Family, ?state=Lagos, ?spec=Corporate (used by the homepage hero search) */
  var params = new URLSearchParams(window.location.search);
  if (params.get("q")) document.getElementById("f-search").value = params.get("q");
  if (params.get("state")) document.getElementById("f-state").value = params.get("state");
  if (params.get("spec")) document.getElementById("f-spec").value = params.get("spec");

  render();
})();
