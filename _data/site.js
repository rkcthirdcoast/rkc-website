// Site-wide constants that are not weekly content.
// Weekly or seasonal facts (prices, links, emails, dates) belong in Club settings, not here.
export default {
  name: "RKC Third Coast FC",
  url: "https://rkcthirdcoast.com",
  // Tim, 2026-10-23. Switch to shop.rkcthirdcoast.com if that subdomain is connected later.
  shop: "https://rkcthirdcoast.myshopify.com/",
  instagram: "https://www.instagram.com/rkcthirdcoast/",
  // Tim, 2026-12-09
  youtube: "https://www.youtube.com/@rkcthirdcoast",
  // RKC organizes its own lake cleanups; dates and sign-up live on Get Involved
  cleanup: "/get-involved/#cleanups",
  stadium: {
    name: "Pritchard Park Stadium",
    complex: "SC Johnson Community Sports Complex",
    street: "2800 Ohio St",
    city: "Racine",
    region: "WI",
    zip: "53406",
    maps: "https://www.google.com/maps/search/?api=1&query=Pritchard+Park+Stadium%2C+2800+Ohio+St%2C+Racine%2C+WI+53406",
  },
  // Where the site's forms send. Empty = forms show as "not switched on yet" and can't be submitted.
  // Google Apps Script web app "RKC Website Forms" in tim.gallion.rkc@gmail.com: saves each form to the
  // RKC Website Forms Sheet (one tab per form) and emails tim@rkcthirdcoast.com. Who gets emailed is set in the script.
  forms: {
    endpoint: "https://script.google.com/macros/s/AKfycbyYRhHqpj6pzcblFCPOsvLbq1SeQyawPmLgEdFnmbS60CscP8vomvgfkGrnD6gtKwgSzg/exec",
    // Cloudflare Turnstile site key, widget "RKC website forms" (public; the secret key lives only in the form script's Script Properties).
    // Empty = no Turnstile check on the forms.
    turnstile: "0x4AAAAAAG5xuCh3ejAE2iIU",
  },
  // Until launch, ask search engines not to index the preview addresses.
  prelaunch: false,
  nav: [
    { label: "Matches", url: "/matches/" },
    { label: "Teams", url: "/teams/" },
    { label: "Club", url: "/club/" },
    { label: "Visit", url: "/visit/" },
    { label: "News", url: "/news/" },
    { label: "Partners", url: "/partners/" },
    { label: "Get Involved", url: "/get-involved/" },
    { label: "Shop", url: "https://rkcthirdcoast.myshopify.com/" },
  ],
};
