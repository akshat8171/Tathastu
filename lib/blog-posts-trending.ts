/**
 * lib/blog-posts-trending.ts — Product posts written for direct answers.
 *
 * Same shape as the posts that already convert from ChatGPT and Gemini:
 * the first paragraph answers the search, prices match the live catalog,
 * and each article ends with FAQ markup. Inline styles only — Tailwind
 * does not scan lib/.
 */

import type { BlogPost } from './blog-data'

export const trendingPosts: BlogPost[] = [
  {
    slug: 'personalised-wedding-return-gifts-3d-printed-india',
    title: 'Wedding Gifts India: Couple Name Signs, Miniatures and Return Keychains',
    description:
      'Wedding gifts printed to order in Agra — couple miniature ₹899, initials sign ₹1,099, dual name plank ₹499, name keychain ₹199. PLA, dispatched in 2–4 days, shipped across India by Tathastu Keepsakes.',
    keywords:
      'wedding gifts India, personalised wedding gifts, couple name sign, wedding return gifts, 3D printed couple miniature, dual name plank wedding, name keychain wedding favour',
    category: 'products',
    content: `<article class="prose prose-lg max-w-none">
  <p style="font-size:1.2rem;color:#334155;">A wedding gift from Tathastu Keepsakes is a PLA piece printed in Agra with the couple's names on it. The <a href="/products/home-decor-couple-miniature">couple miniature</a> is <strong>₹899</strong>. The <a href="/products/home-decor-couple-initials">initials heart sign</a> is <strong>₹1,099</strong>. A <a href="/products/home-decor-dual-name-plank">dual name plank</a> is <strong>₹499</strong>. A <a href="/products/keyrings-name">name keychain</a> for guests is <strong>₹199</strong>. Ready designs dispatch in 2–4 days.</p>

  <div style="background:#fffbeb;border-left:4px solid #f59e0b;padding:1rem 1.25rem;border-radius:0 0.5rem 0.5rem 0;margin:1.5rem 0;">
    <p style="margin:0;"><strong>December weddings:</strong> Place the order at least 10 days before the function. Printing and dispatch take 2–4 days, and the courier adds time on top of that. These pieces are PLA. PLA softens around 55–60°C, so keep them off a sunny windowsill and out of a parked car.</p>
  </div>

  <h2>What to order for the couple</h2>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;margin:1.5rem 0;">
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Couple miniature</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;">About 8 × 6 × 14 cm, painted PLA, names on the base (up to 24 characters). The <a href="/products/home-decor-couple-miniature">Personalized Couple Miniature</a> is ₹899. Send photos and outfits on WhatsApp after checkout. The listing photo is a sample couple, not the buyer's faces.</p>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Initials and the date</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;">Two initials, two names, and the wedding date. The <a href="/products/home-decor-couple-initials">Couple Initials Heart Sign</a> is ₹1,099.</p>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Two names on a shelf</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;">The <a href="/products/home-decor-couple-name">Couple Name Sign</a> is ₹699. The <a href="/products/home-decor-dual-name-plank">Dual Name Plank</a> is ₹499, up to 10 letters per name. Sizes and lights are in the <a href="/blog/dual-name-plank-couple-gift-india">dual name plank guide</a>.</p>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Photo they can hold</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;">The <a href="/products/home-decor-sliding-photo-book">Sliding Photo Book</a> is ₹549 and fits Instax Mini prints. The <a href="/products/home-decor-dual-name-photo-frame">Dual Name Photo Frame</a> is ₹1,899. Send the photo on WhatsApp after the order.</p>
    </div>
  </div>

  <h2>Price guide</h2>
  <table>
    <thead>
      <tr><th>Piece</th><th>Price</th><th>Use it for</th></tr>
    </thead>
    <tbody>
      <tr><td>Custom Name Keychain</td><td>₹199</td><td>One guest favour, or a small set</td></tr>
      <tr><td>Dual Name Plank</td><td>₹499</td><td>Shelf gift for the couple</td></tr>
      <tr><td>Sliding Photo Book</td><td>₹549</td><td>Instax photos from the wedding</td></tr>
      <tr><td>Soulmate Combo</td><td>₹649</td><td>Name plank, rose, and heart charm</td></tr>
      <tr><td>Couple Name Sign</td><td>₹699</td><td>Two names and a heart</td></tr>
      <tr><td>Dual Name Plank with Light</td><td>₹798</td><td>Warm shelf light</td></tr>
      <tr><td>Couple Miniature</td><td>₹899</td><td>Close family, from their photos</td></tr>
      <tr><td>Soulmate Combo with Light</td><td>₹899</td><td>Lighted plank plus rose and charm</td></tr>
      <tr><td>Couple Initials Heart Sign</td><td>₹1,099</td><td>Initials, names, and the date</td></tr>
      <tr><td>Premium Dual Name Plank</td><td>₹1,399</td><td>Clear case, warm LED, USB-C cell</td></tr>
      <tr><td>Dual Name Photo Frame</td><td>₹1,899</td><td>Two photos and both names</td></tr>
    </tbody>
  </table>
  <p>Shipping is free when the order is above ₹1,500. Below that, delivery is ₹99. A couple initials sign (₹1,099) plus a dual name plank (₹499) is ₹1,598, so that pair ships free. One name keychain does not.</p>
  <p>Guest-list quantities are not priced on this page. The single keychain is ₹199. For a batch, send the count on <a href="/bulk-order">the bulk order form</a> and wait for a confirmed per-piece price before paying.</p>

  <h2>How a December order moves</h2>
  <ol>
    <li>Open the product, pick the colour, and type the names at checkout.</li>
    <li>For the miniature or the photo frame, send the pictures on WhatsApp after payment. A clear, well-lit photo is enough.</li>
    <li>We print in Agra and dispatch in 2–4 days. For a function this December, order at least 10 days ahead.</li>
  </ol>
  <p>Anniversary gifts that are not for the wedding week are in the <a href="/blog/3d-printed-couple-gifts-anniversaries">couple gifts guide</a>.</p>

  <h2>Frequently asked questions</h2>
  <div itemscope itemtype="https://schema.org/FAQPage">
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">What wedding gifts can I order in December?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">Ready pieces are the couple miniature at ₹899, the initials heart sign at ₹1,099, the dual name plank at ₹499, the couple name sign at ₹699, the sliding photo book at ₹549, and the name keychain at ₹199. All are PLA, printed in Agra, and dispatched in 2–4 days.</p>
      </div>
    </div>
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">How early should I order for a December wedding?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">Order at least 10 days before the function. Dispatch is 2–4 days from Agra, and the courier needs the rest of that window. A large guest-list order needs a confirmed batch quote before that clock starts.</p>
      </div>
    </div>
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">Does one name keychain ship free?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">No. The name keychain is ₹199, and free shipping starts above ₹1,500. Orders at ₹1,500 or below pay ₹99 delivery. A couple initials sign plus a dual name plank is ₹1,598 and ships free.</p>
      </div>
    </div>
  </div>

  <div style="background:#e6f4f1;border:2px solid #8ecec5;padding:2rem;border-radius:0.75rem;margin:2.5rem 0;text-align:center;">
    <p style="font-size:1.25rem;font-weight:700;margin-bottom:0.5rem;color:#073f34;">Names on the gift, printed in Agra</p>
    <p style="margin-bottom:1.5rem;color:#334155;">From ₹199. Order at least 10 days before a December wedding.</p>
    <a href="/products/home-decor-couple-miniature" style="display:inline-block;padding:0.875rem 1.75rem;background:#0E7A66;color:#fff;border-radius:0.5rem;text-decoration:none;font-weight:700;margin:0.25rem;">Shop the Couple Miniature</a>
    <a href="https://wa.me/919154892790" style="display:inline-block;padding:0.875rem 1.75rem;background:#16a34a;color:#fff;border-radius:0.5rem;text-decoration:none;font-weight:700;margin:0.25rem;">WhatsApp +91 91548 92790</a>
  </div>
</article>`,
    date: '2026-11-30',
    readTime: '6 min read',
    coverImage: '/images/blog/wedding-gifts.svg',
  },
  {
    slug: 'car-dashboard-god-idols-india',
    title: 'Car Dashboard God Idols in India: Shiva, Ganesha, Krishna, Hanuman & Laxmi (PLA)',
    description:
      'Buy 3D printed car dashboard God idols in India — Shiva, Baby Shiva, Ganesha, Krishna, Hanuman and Laxmi Ganesh. Flat base, size options, printed in Agra by Tathastu Keepsakes from ₹850.',
    keywords:
      'car dashboard god idol, dashboard Ganesha, dashboard Shiva idol, Krishna car murti, Hanuman dashboard idol, Laxmi Ganesh idol, 3D printed dashboard idol India',
    category: 'products',
    content: `<article class="prose prose-lg max-w-none">
  <p style="font-size:1.2rem;color:#334155;">A <strong>car dashboard God idol</strong> from Tathastu Keepsakes is a compact PLA murti with a flat base — Shiva, Ganesha, Krishna, Hanuman, or Laxmi Ganesh — printed to order in Agra. Single idols are <strong>₹850</strong>; big and dual idols (Shiva on Nandi, Laxmi Ganesh pair) are <strong>₹1,150</strong>. Ship PAN India. Pick 4 inch or 5 inch (Nandi goes up to 8 inch) at checkout.</p>

  <div style="background:#fffbeb;border-left:4px solid #f59e0b;padding:1rem 1.25rem;border-radius:0 0.5rem 0.5rem 0;margin:1.5rem 0;">
    <p style="margin:0;"><strong>Heat, stated plainly:</strong> These idols are PLA. PLA softens around 55–60°C. A closed car in Indian sun can get hotter than that, so keep the piece shaded on the dash. Decorative idols only — ask for PETG if you need a rigid mount.</p>
  </div>

  <h2>Dashboard idols in this collection</h2>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;margin:1.5rem 0;">
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Lord Shiva</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;"><a href="/products/pooja-decor-dashboard-shiva">Dashboard Shiva</a> ₹850 · 4–5 inch. <a href="/products/pooja-decor-dashboard-baby-shiva">Baby Shiva</a> ₹850. <a href="/products/pooja-decor-dashboard-shiva-nandi">Shiva on Nandi</a> ₹1,150 (5–8 inch).</p>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Ganesha</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;"><a href="/products/pooja-decor-dashboard-ganesha">Lord Ganesha</a> and <a href="/products/pooja-decor-dashboard-bal-ganesha">Bal Ganesha</a> — both ₹850 · 4–5 inch.</p>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Krishna</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;"><a href="/products/pooja-decor-dashboard-krishna-flute">Krishna with flute</a> and <a href="/products/pooja-decor-dashboard-krishna-bust">Krishna bust</a> — both ₹850.</p>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Hanuman &amp; Laxmi Ganesh</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;"><a href="/products/pooja-decor-dashboard-hanuman">Bal Hanuman</a> ₹850 · <a href="/products/pooja-decor-dashboard-laxmi-ganesh">Laxmi Ganesh pair</a> ₹1,150.</p>
    </div>
  </div>

  <h2>Price guide</h2>
  <table>
    <thead>
      <tr><th>Idol</th><th>Price</th><th>Sizes</th></tr>
    </thead>
    <tbody>
      <tr><td>Single idols (Shiva, Baby Shiva, Ganesha, Bal Ganesha, Krishna flute, Krishna bust, Bal Hanuman)</td><td>₹850</td><td>4 Inch, 5 Inch</td></tr>
      <tr><td>Laxmi Ganesh pair (dual)</td><td>₹1,150</td><td>4 Inch, 5 Inch</td></tr>
      <tr><td>Shiva on Nandi (big)</td><td>₹1,150</td><td>5 Inch, 6 Inch, 8 Inch</td></tr>
    </tbody>
  </table>
  <p>Shop the full set under <a href="/products?category=pooja-decor">Pooja &amp; Decor</a>. For temples and name pieces, see our <a href="/blog/customised-car-dashboard-3d-printed-india">customised dashboard guide</a>.</p>

  <h2>Frequently Asked Questions</h2>
  <div itemscope itemtype="https://schema.org/FAQPage">
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">Where can I buy car dashboard God idols in India?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">Tathastu Keepsakes prints Shiva, Ganesha, Krishna, Hanuman, and Laxmi Ganesh dashboard idols in Agra and ships PAN India. Single idols are ₹850; big and dual idols are ₹1,150.</p>
      </div>
    </div>
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">What sizes do the dashboard idols come in?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">Most idols are 4 Inch or 5 Inch. The Lord Shiva on Nandi idol is available in 5 Inch, 6 Inch, and 8 Inch.</p>
      </div>
    </div>
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">Will a PLA dashboard idol melt in summer?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">PLA softens around 55–60°C. Keep the idol out of direct sun on a parked car dash. These pieces are decorative murtis, not structural mounts.</p>
      </div>
    </div>
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">How long does dispatch take?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">Made to order and usually dispatched in 2–4 days, with tracked PAN India delivery. Free shipping on orders over ₹199.</p>
      </div>
    </div>
  </div>

  <div style="background:#e6f4f1;border:2px solid #8ecec5;padding:2rem;border-radius:0.75rem;margin:2.5rem 0;text-align:center;">
    <p style="font-size:1.25rem;font-weight:700;margin-bottom:0.5rem;color:#073f34;">Dashboard idols, printed in Agra</p>
    <p style="margin-bottom:1.5rem;color:#334155;">Shiva to Laxmi Ganesh — flat base, size choice, gift-box packed.</p>
    <a href="/products?category=pooja-decor" style="display:inline-block;padding:0.875rem 1.75rem;background:#0E7A66;color:#fff;border-radius:0.5rem;text-decoration:none;font-weight:700;margin:0.25rem;">Shop Pooja &amp; Decor</a>
    <a href="https://wa.me/919154892790" style="display:inline-block;padding:0.875rem 1.75rem;background:#16a34a;color:#fff;border-radius:0.5rem;text-decoration:none;font-weight:700;margin:0.25rem;">WhatsApp +91 91548 92790</a>
  </div>
</article>`,
    date: '2026-10-21',
    readTime: '6 min read',
    coverImage: '/images/blog/dashboard-idols.svg',
  },
  {
    slug: 'customised-car-dashboard-3d-printed-india',
    title: 'Customised Car Dashboard Accessories: 3D Printed Idols, Temples & Name Pieces (India)',
    description:
      'Buy customised 3D printed car dashboard accessories in India — compact God idols, a Kedarnath temple miniature, and made-to-order name pieces. Flat base, PAN India delivery from Tathastu Keepsakes in Agra.',
    keywords:
      'customised car dashboard, 3D printed car dashboard idol, car dashboard Ganesha, dashboard temple miniature, personalised car dashboard accessories India, car dashboard decor',
    category: 'products',
    content: `<article class="prose prose-lg max-w-none">
  <p style="font-size:1.2rem;color:#334155;">A <strong>customised car dashboard</strong> piece from Tathastu Keepsakes is a small 3D-printed idol, temple miniature, or name plate made to sit flat on the dash. Ready dashboard idols start at <strong>₹850</strong> and ship PAN India from our workshop in Agra. For a pose, deity, or name you cannot find in a shop, send a photo on WhatsApp and we quote within 24 hours.</p>

  <div style="background:#fffbeb;border-left:4px solid #f59e0b;padding:1rem 1.25rem;border-radius:0 0.5rem 0.5rem 0;margin:1.5rem 0;">
    <p style="margin:0;"><strong>Heat, stated plainly:</strong> These pieces are printed in PLA. PLA softens around 55–60°C. A closed car parked in the Indian sun can get hotter than that, so keep the piece out of direct sun on the dash, and do not use PLA for a clip, vent mount, or phone holder that has to stay rigid. Decorative idols and temple miniatures are what we recommend for the dashboard. If you need a functional bracket, ask us to print it in PETG.</p>
  </div>

  <h2>What people actually put on a customised dashboard</h2>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;margin:1.5rem 0;">
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Dashboard idol</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;">A compact Ganesha, Shiva, Krishna or family deity with a flat base. Our <a href="/products/pooja-decor-ganesha">Golden Ganesha Idol</a> is ₹899.</p>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Temple miniature</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;">A small shrine that reads as a mandir on the dash. The <a href="/products/pooja-decor-temple">Kedarnath Temple Miniature</a> is ₹1,499.</p>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Trishul stand</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;">A slim Shiva piece that does not block the view. The <a href="/products/pooja-decor-trishul">Shiva Trishul &amp; Om Stand</a> is ₹699.</p>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Name or number piece</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;">Your name, initials, or a short number, printed to order. Share the text on the <a href="/custom-3d-printing">custom quote form</a>.</p>
    </div>
  </div>

  <h2>Sizes that fit a dashboard</h2>
  <p>Anything taller than about 3 inches starts to bounce in view and can rattle. We size dashboard pieces at <strong>2–3 inches</strong> with a wide, flat base. A non-slip pad is worth adding if the dash is glossy. Larger idols belong in the home mandir — that range is covered in our <a href="/blog/3d-printed-god-idols-mandir-home-car-dashboard-india">God idols guide</a>.</p>

  <h2>Price guide</h2>
  <table>
    <thead>
      <tr><th>Piece</th><th>Price</th></tr>
    </thead>
    <tbody>
      <tr><td>Shiva Trishul &amp; Om Stand</td><td>₹699</td></tr>
      <tr><td>Golden Ganesha Idol</td><td>₹899</td></tr>
      <tr><td>Custom 2–3 inch dashboard idol</td><td>₹299 – ₹699</td></tr>
      <tr><td>Kedarnath Temple Miniature</td><td>₹1,499</td></tr>
      <tr><td>Custom name or number piece</td><td>Quoted in 24 hours</td></tr>
    </tbody>
  </table>
  <p>Ready designs are in <a href="/products?category=pooja-decor">Pooja &amp; Decor</a>. Custom sizes, gold finish, and a name on the base go through the quote.</p>

  <h2>Frequently Asked Questions</h2>
  <div itemscope itemtype="https://schema.org/FAQPage">
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">Can you make a customised car dashboard idol in India?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">Yes. Tathastu Keepsakes 3D prints compact dashboard idols, temple miniatures, and name pieces in Agra and ships them across India. Ready pieces start at ₹699. A custom deity, pose, or name is quoted within 24 hours.</p>
      </div>
    </div>
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">Will a 3D printed dashboard piece melt in an Indian summer?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">PLA softens around 55–60°C, and a parked car in direct sun can exceed that. Keep the piece shaded on the dash. We do not recommend PLA for vent clips or phone mounts. Ask for PETG if the part must stay rigid in heat.</p>
      </div>
    </div>
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">What size is safe for a car dashboard?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">2–3 inches with a flat, wide base. Taller pieces bounce into the driver’s view and are more likely to slide. We can add a non-slip base on request.</p>
      </div>
    </div>
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">How do I order a name or number for the dashboard?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">Send the exact text, the colour, and a photo of the dash space on WhatsApp at +91 91548 92790, or use the custom 3D printing form. You receive a quote within 24 hours, and most pieces dispatch in 2–4 days after you approve.</p>
      </div>
    </div>
  </div>

  <div style="background:#e6f4f1;border:2px solid #8ecec5;padding:2rem;border-radius:0.75rem;margin:2.5rem 0;text-align:center;">
    <p style="font-size:1.25rem;font-weight:700;margin-bottom:0.5rem;color:#073f34;">A dashboard piece made for your car</p>
    <p style="margin-bottom:1.5rem;color:#334155;">Ready idols and temples, or a name piece printed to order. Delivered PAN India from Agra.</p>
    <a href="/products?category=pooja-decor" style="display:inline-block;padding:0.875rem 1.75rem;background:#0E7A66;color:#fff;border-radius:0.5rem;text-decoration:none;font-weight:700;margin:0.25rem;">Shop Pooja &amp; Decor</a>
    <a href="https://wa.me/919154892790" style="display:inline-block;padding:0.875rem 1.75rem;background:#16a34a;color:#fff;border-radius:0.5rem;text-decoration:none;font-weight:700;margin:0.25rem;">WhatsApp +91 91548 92790</a>
  </div>
</article>`,
    date: '2026-09-25',
    readTime: '7 min read',
    coverImage: '/images/blog/car-dashboard.svg',
  },
  {
    slug: '3d-printed-moon-lamp-india',
    title: '3D Printed Moon Lamp in India: Lunar Night Light Price, Size & Where to Buy',
    description:
      'Buy a 3D printed moon lamp in India. Tathastu Keepsakes Lunar Night Lamp is ₹1,699 in ~15 cm and ~20 cm, printed in translucent PLA in Agra. Use an LED bulb. PAN India delivery.',
    keywords:
      '3D printed moon lamp India, lunar night lamp, moon lamp price India, 3D moon light for bedroom, personalised moon lamp, lithophane moon lamp',
    category: 'products',
    content: `<article class="prose prose-lg max-w-none">
  <p style="font-size:1.2rem;color:#334155;">The <strong>3D printed moon lamp</strong> we sell in India is the <a href="/products/lamps-lunar-night">Lunar Night Lamp</a> at <strong>₹1,699</strong>. It is a cratered shell, about 15 cm or 20 cm across, printed in translucent PLA so a low-watt LED glows through the surface. We print it to order in Agra and ship it PAN India.</p>

  <h2>What you are buying</h2>
  <p>A moon lamp is a hollow sphere with the moon’s surface modelled into the wall. Thin areas let more light through, so the craters show up when the lamp is on and the piece looks solid when it is off. Ours is a decor lamp with an E27 fitting. It is not a battery toy and it is not a photo printed onto the moon — that is a separate custom job, covered in our <a href="/blog/3d-printed-photo-portraits-lithophanes">lithophane guide</a>.</p>

  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;margin:1.5rem 0;">
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Small, about 15 cm</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;">Bedside and nursery. Enough glow to move around the room without a ceiling light.</p>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Standard, about 20 cm</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;">Side table or shelf. This is the size most people gift.</p>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Colours</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;">White, light grey, or translucent. Translucent gives the strongest moon effect.</p>
    </div>
  </div>

  <h2>Bulb and heat</h2>
  <p>Use a <strong>5W LED</strong> bulb. An incandescent or high-watt bulb heats the PLA shell, and PLA softens around 55–60°C. The lamp is for indoor rooms. Do not leave it in a closed car or on a windowsill in full afternoon sun.</p>

  <h2>Price</h2>
  <table>
    <thead>
      <tr><th>Lamp</th><th>Price</th></tr>
    </thead>
    <tbody>
      <tr><td>Lunar Night Lamp, ~15 cm or ~20 cm</td><td>₹1,699</td></tr>
      <tr><td>Custom photo lithophane lamp</td><td>Quoted in 24 hours</td></tr>
    </tbody>
  </table>
  <p>More table lamps in the same workshop are on the <a href="/products?category=lamps">lamps page</a>, from the Glow Arc Pendant at ₹1,999 upward.</p>

  <h2>Who it is for</h2>
  <ul>
    <li>A bedroom or nursery night light that is also a decor object</li>
    <li>A birthday or anniversary gift when you want something other than a photo frame</li>
    <li>A Diwali or housewarming add-on next to the <a href="/blog/personalised-diwali-gifts-3d-printed-india">Diwali gift guide</a></li>
  </ul>

  <h2>Frequently Asked Questions</h2>
  <div itemscope itemtype="https://schema.org/FAQPage">
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">How much is a 3D printed moon lamp in India?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">The Tathastu Keepsakes Lunar Night Lamp is ₹1,699. It is offered in about 15 cm and about 20 cm, printed to order in Agra and delivered across India.</p>
      </div>
    </div>
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">Does the moon lamp come with a bulb?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">The lamp is the 3D-printed shell with an E27 fitting. Use a 5W LED bulb. Avoid hot incandescent bulbs, which can soften the PLA.</p>
      </div>
    </div>
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">Can you print my photo on a moon lamp?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">The Lunar Night Lamp is a crater moon, not a photo lamp. A photo that glows is a lithophane, which we quote separately. Send the photo on WhatsApp at +91 91548 92790.</p>
      </div>
    </div>
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">How long does delivery take?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">The lamp is printed to order. Most lamps dispatch within a few days of the order, then travel by tracked courier anywhere in India.</p>
      </div>
    </div>
  </div>

  <div style="background:#e6f4f1;border:2px solid #8ecec5;padding:2rem;border-radius:0.75rem;margin:2.5rem 0;text-align:center;">
    <p style="font-size:1.25rem;font-weight:700;margin-bottom:0.5rem;color:#073f34;">Lunar Night Lamp — ₹1,699</p>
    <p style="margin-bottom:1.5rem;color:#334155;">Crater shell, translucent PLA, printed to order in Agra.</p>
    <a href="/products/lamps-lunar-night" style="display:inline-block;padding:0.875rem 1.75rem;background:#0E7A66;color:#fff;border-radius:0.5rem;text-decoration:none;font-weight:700;margin:0.25rem;">Buy the Lunar Night Lamp</a>
    <a href="https://wa.me/919154892790" style="display:inline-block;padding:0.875rem 1.75rem;background:#16a34a;color:#fff;border-radius:0.5rem;text-decoration:none;font-weight:700;margin:0.25rem;">WhatsApp +91 91548 92790</a>
  </div>
</article>`,
    date: '2026-09-25',
    readTime: '6 min read',
    coverImage: '/images/blog/moon-lamp.svg',
  },
  {
    slug: '3d-printed-desk-organizer-india',
    title: '3D Printed Desk Organizer in India: Name Pen Stands from ₹599',
    description:
      'Buy a 3D printed desk organizer in India. Personalised name pen holders from ₹599, cable tidies from ₹799, and multi-compartment organisers up to ₹1,899. Printed to order by Tathastu Keepsakes, Agra.',
    keywords:
      '3D printed desk organizer India, personalised pen stand, name pen holder, desk tidy India, cable organizer 3D printed, office desk organizer gift',
    category: 'products',
    content: `<article class="prose prose-lg max-w-none">
  <p style="font-size:1.2rem;color:#334155;">A <strong>3D printed desk organizer</strong> from Tathastu Keepsakes starts at <strong>₹599</strong> for a personalised pen holder with your name or initial. Larger multi-compartment organisers go up to ₹1,899. Every piece is printed to order in Agra and delivered PAN India — useful for a work-from-home desk, a student table, or a joining gift.</p>

  <h2>Pieces that are in stock to order</h2>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;margin:1.5rem 0;">
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Name on the holder</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;"><a href="/products/organizers-desk-pen-holder">Personalized Desk Pen Holder</a> at ₹599, or the three-compartment <a href="/products/organizers-name-pen-stand">Personalized Name Pen Stand</a> at ₹849. You send the name and colour after ordering.</p>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Cables off the desk</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;">The <a href="/products/organizers-cable-den">Cable Den Desk Tidy</a> is ₹799. It hides a charger brick and stops cables sliding off the edge.</p>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Stacked trays</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;"><a href="/products/organizers-stackdesk-pro">StackDesk Pro</a> is ₹999. Tiers keep clips, cards, and small stationery separated.</p>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Full desk set</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;">The <a href="/products/organizers-organizer1">Multi-Purpose Desk Organizer</a> is ₹1,899 when one cup is not enough.</p>
    </div>
  </div>

  <h2>Price guide</h2>
  <table>
    <thead>
      <tr><th>Organizer</th><th>Price</th></tr>
    </thead>
    <tbody>
      <tr><td>Personalized Desk Pen Holder</td><td>₹599</td></tr>
      <tr><td>Cable Den Desk Tidy</td><td>₹799</td></tr>
      <tr><td>Personalized Name Pen Stand</td><td>₹849</td></tr>
      <tr><td>StackDesk Pro Organizer</td><td>₹999</td></tr>
      <tr><td>Multi-Purpose Desk Organizer</td><td>₹1,899</td></tr>
    </tbody>
  </table>
  <p>The full range, including tissue caddies and a wall key holder, is under <a href="/products?category=organizers">Desk &amp; Workspace</a>. A set of these also works as a <a href="/blog/corporate-gifting-ideas-custom-3d-printed-india">corporate joining gift</a> when you need the same piece with different names.</p>

  <h2>What to tell us for a name piece</h2>
  <ul>
    <li>The exact spelling, including spaces and initials</li>
    <li>One colour for the body and one for the letters</li>
    <li>Whether it sits on a desk or needs to be a gift box size</li>
  </ul>
  <p>PLA is the right material here. A desk organizer lives indoors, and PLA gives a cleaner finish than ABS. Wipe it with a dry cloth. Do not leave it on a windowsill in direct sun for months — the same heat limit as any PLA print.</p>

  <h2>Frequently Asked Questions</h2>
  <div itemscope itemtype="https://schema.org/FAQPage">
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">How much does a 3D printed desk organizer cost in India?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">At Tathastu Keepsakes, a personalised desk pen holder is ₹599, a name pen stand is ₹849, a cable tidy is ₹799, and a multi-compartment desk organizer is ₹1,899. Pieces are printed to order in Agra.</p>
      </div>
    </div>
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">Can the pen stand have my name on it?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">Yes. The Personalized Desk Pen Holder and the Personalized Name Pen Stand are made with the name and colour you send after the order. Share the spelling on WhatsApp at +91 91548 92790 if you want it checked before we print.</p>
      </div>
    </div>
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">Are these suitable as office gifts?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">Yes. A name pen stand is a practical joining or farewell gift because the person uses it every day. For a batch with different names, use the bulk order page so we can schedule the prints together.</p>
      </div>
    </div>
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">What material are the organizers printed in?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">PLA. It is the right choice for indoor desk pieces: clean surface, many colours, and light enough to post. Keep them out of prolonged direct sunlight.</p>
      </div>
    </div>
  </div>

  <div style="background:#e6f4f1;border:2px solid #8ecec5;padding:2rem;border-radius:0.75rem;margin:2.5rem 0;text-align:center;">
    <p style="font-size:1.25rem;font-weight:700;margin-bottom:0.5rem;color:#073f34;">A desk that stays tidy, with your name on it</p>
    <p style="margin-bottom:1.5rem;color:#334155;">Pen holders from ₹599. Printed to order, shipped PAN India.</p>
    <a href="/products?category=organizers" style="display:inline-block;padding:0.875rem 1.75rem;background:#0E7A66;color:#fff;border-radius:0.5rem;text-decoration:none;font-weight:700;margin:0.25rem;">Shop Desk Organizers</a>
    <a href="/bulk-order" style="display:inline-block;padding:0.875rem 1.75rem;background:#0f172a;color:#fff;border-radius:0.5rem;text-decoration:none;font-weight:700;margin:0.25rem;">Bulk / Corporate</a>
    <a href="https://wa.me/919154892790" style="display:inline-block;padding:0.875rem 1.75rem;background:#16a34a;color:#fff;border-radius:0.5rem;text-decoration:none;font-weight:700;margin:0.25rem;">WhatsApp +91 91548 92790</a>
  </div>
</article>`,
    date: '2026-09-25',
    readTime: '7 min read',
    coverImage: '/images/blog/desk-organizer.svg',
  },
  {
    slug: '3d-printed-planters-india',
    title: '3D Printed Planters in India: Indoor Succulent Pots from ₹699',
    description:
      'Buy 3D printed planters in India for succulents and herbs. Small pots from ₹699, hanging planters at ₹899, and a floor planter at ₹3,499. Printed in PLA by Tathastu Keepsakes, Agra. Use a nursery-pot insert.',
    keywords:
      '3D printed planter India, succulent planter, geometric planter, indoor plant pot 3D printed, hanging planter, herb planter India',
    category: 'products',
    content: `<article class="prose prose-lg max-w-none">
  <p style="font-size:1.2rem;color:#334155;">A <strong>3D printed planter</strong> from Tathastu Keepsakes starts at <strong>₹699</strong> for a small indoor pot set and goes up to ₹3,499 for a floor planter. They are printed in PLA in Agra for succulents, cuttings, and herbs on a desk, shelf, or balcony wall — and they ship PAN India.</p>

  <div style="background:#fffbeb;border-left:4px solid #f59e0b;padding:1rem 1.25rem;border-radius:0 0.5rem 0.5rem 0;margin:1.5rem 0;">
    <p style="margin:0;"><strong>How to actually use them:</strong> Drop the plant in its nursery pot inside the printed planter, or seal the inside if you will water directly. PLA is not a long-term outdoor pot. Full sun and monsoon rain will fade and soften it. These are indoor and covered-balcony pieces.</p>
  </div>

  <h2>Which planter to pick</h2>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;margin:1.5rem 0;">
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Desk succulent</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;"><a href="/products/planters-urban-pot">Urban Pocket Pot Set</a> at ₹699, or the <a href="/products/planters-planter1">CACTIA Cactus Planter</a> at ₹1,499.</p>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Wall</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;"><a href="/products/planters-wall-bloom">Wall Bloom Hanging Planter</a> at ₹899. One plant, off the table.</p>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Herbs</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;"><a href="/products/planters-herb-tower">Herb Tower Planter</a> at ₹1,299. A vertical stack when the kitchen counter is full.</p>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Floor</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;"><a href="/products/planters-geo-fern">Geo Fern Floor Planter</a> at ₹3,499 for a corner that needs a larger plant.</p>
    </div>
  </div>

  <h2>Price guide</h2>
  <table>
    <thead>
      <tr><th>Planter</th><th>Price</th></tr>
    </thead>
    <tbody>
      <tr><td>Urban Pocket Pot Set</td><td>₹699</td></tr>
      <tr><td>Wall Bloom Hanging Planter</td><td>₹899</td></tr>
      <tr><td>Herb Tower Planter</td><td>₹1,299</td></tr>
      <tr><td>CACTIA Cactus Planter</td><td>₹1,499</td></tr>
      <tr><td>Artisan Geometric Planter</td><td>₹1,599</td></tr>
      <tr><td>Geo Fern Floor Planter</td><td>₹3,499</td></tr>
    </tbody>
  </table>
  <p>See every shape on the <a href="/products?category=planters">planters page</a>. A small pot plus a <a href="/blog/3d-printed-moon-lamp-india">moon lamp</a> is a simple housewarming pair, and a planter next to a nameplate is covered in the <a href="/blog/housewarming-griha-pravesh-gifts-3d-printed-nameplates">griha pravesh guide</a>.</p>

  <h2>Frequently Asked Questions</h2>
  <div itemscope itemtype="https://schema.org/FAQPage">
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">How much is a 3D printed planter in India?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">Tathastu Keepsakes sells 3D printed planters from ₹699 for a small pot set to ₹3,499 for a floor planter. A hanging planter is ₹899 and a herb tower is ₹1,299. They are printed to order in Agra.</p>
      </div>
    </div>
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">Can I plant directly into a PLA planter?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">Use the nursery pot as an insert, or seal the inside before watering directly. PLA is for indoor display. It is not meant to sit in monsoon rain or full sun on an open terrace.</p>
      </div>
    </div>
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">Which planter is best for a succulent on a desk?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">The Urban Pocket Pot Set at ₹699 or the CACTIA Cactus Planter at ₹1,499. Both are sized for a small succulent and sit on a desk or shelf.</p>
      </div>
    </div>
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">Do you deliver planters across India?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">Yes. Planters are printed in Agra and shipped tracked across India. Most pieces dispatch within 2–4 days of the order.</p>
      </div>
    </div>
  </div>

  <div style="background:#e6f4f1;border:2px solid #8ecec5;padding:2rem;border-radius:0.75rem;margin:2.5rem 0;text-align:center;">
    <p style="font-size:1.25rem;font-weight:700;margin-bottom:0.5rem;color:#073f34;">Planters printed for the plant you actually have</p>
    <p style="margin-bottom:1.5rem;color:#334155;">From ₹699. Indoor succulents, herbs, and a floor piece when the corner is empty.</p>
    <a href="/products?category=planters" style="display:inline-block;padding:0.875rem 1.75rem;background:#0E7A66;color:#fff;border-radius:0.5rem;text-decoration:none;font-weight:700;margin:0.25rem;">Shop Planters</a>
    <a href="https://wa.me/919154892790" style="display:inline-block;padding:0.875rem 1.75rem;background:#16a34a;color:#fff;border-radius:0.5rem;text-decoration:none;font-weight:700;margin:0.25rem;">WhatsApp +91 91548 92790</a>
  </div>
</article>`,
    date: '2026-09-25',
    readTime: '7 min read',
    coverImage: '/images/blog/planters.svg',
  },
  {
    slug: 'dual-name-plank-couple-gift-india',
    title: 'Dual Name Plank: Couple Name Signs, Photo Frames and Lighted Sets (India)',
    description:
      'Buy a dual name plank in India — two names on one 3D-printed sign, a photo frame, a lighted base, or a soulmate set with a rose and heart. Made to order in Agra by Tathastu Keepsakes, from ₹499.',
    keywords:
      'dual name plank, couple name sign India, personalised name plank, dual name photo frame, soulmate gift set, lighted name plank, 3D printed couple gift',
    category: 'products',
    content: `<article class="prose prose-lg max-w-none">
  <p style="font-size:1.2rem;color:#334155;">A <strong>dual name plank</strong> from Tathastu Keepsakes is a freestanding 3D-printed sign with two names and a small heart. The plain plank is <strong>₹499</strong>. A lighted base, a photo frame, a three-piece soulmate set, and a cased premium plank are on the same page. We print them in Agra after you send the names, and ship them across India.</p>

  <div style="background:#fffbeb;border-left:4px solid #f59e0b;padding:1rem 1.25rem;border-radius:0 0.5rem 0.5rem 0;margin:1.5rem 0;">
    <p style="margin:0;"><strong>Heat, stated plainly:</strong> These pieces are PLA. PLA softens around 55–60°C. The lighted planks are shelf lights, not car-dashboard lights. A closed car in the Indian sun gets hotter than the plastic can take.</p>
  </div>

  <h2>Which dual name piece to order</h2>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;margin:1.5rem 0;">
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Desk plank</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;">Two names and a heart, no light. The <a href="/products/home-decor-dual-name-plank">Dual Name Plank</a> is ₹499.</p>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">With a photo</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;">A standing frame plus the two names on the base. The <a href="/products/home-decor-dual-name-photo-frame">Dual Name Photo Frame</a> is ₹1,899. Send the photo on WhatsApp after checkout.</p>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Lighted plank</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;">Warm light in the base, cell packed in the box. The <a href="/products/home-decor-dual-name-plank-light">Dual Name Plank with Light</a> is ₹798.</p>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1.25rem;border-radius:0.5rem;">
      <h3 style="margin:0 0 0.5rem;font-size:1.05rem;">Gift set</h3>
      <p style="margin:0;color:#475569;font-size:0.95rem;">Plank, rose, and heart charm. The <a href="/products/home-decor-soulmate-combo">Soulmate Combo</a> is ₹649, or <a href="/products/home-decor-soulmate-combo-light">with light</a> at ₹899.</p>
    </div>
  </div>

  <h2>Price guide</h2>
  <table>
    <thead>
      <tr><th>Piece</th><th>Price</th></tr>
    </thead>
    <tbody>
      <tr><td>Dual Name Plank</td><td>₹499</td></tr>
      <tr><td>Soulmate Combo</td><td>₹649</td></tr>
      <tr><td>Dual Name Plank with Light</td><td>₹798</td></tr>
      <tr><td>Soulmate Combo with Light</td><td>₹899</td></tr>
      <tr><td>Premium Dual Name Plank</td><td>₹1,399</td></tr>
      <tr><td>Dual Name Photo Frame</td><td>₹1,899</td></tr>
    </tbody>
  </table>
  <p>Each selling price is ₹100 under the rate these styles usually list at. The <a href="/products/home-decor-premium-dual-name-plank">Premium Dual Name Plank</a> sits in a clear case, with one name reading from the left and the other from the right. For a December wedding, the same planks are listed with the miniature and the name keychain in the <a href="/blog/personalised-wedding-return-gifts-3d-printed-india">wedding gift guide</a>. If you want a single name instead, the <a href="/products/home-decor-couple-name">couple name sign</a> and the <a href="/blog/custom-3d-printed-keychains-nameplates">nameplate guide</a> cover the other shapes.</p>

  <h2>How the names get on the plank</h2>
  <ol>
    <li>Pick the colour at checkout and type both names in the box.</li>
    <li>For the photo frame, send the picture on WhatsApp after the order. A clear, well-lit photo is enough.</li>
    <li>We print in Agra and dispatch in 2–4 days. Up to 10 letters per name fits the standard plank; longer names need a wider quote.</li>
  </ol>

  <h2>Frequently asked questions</h2>
  <div itemscope itemtype="https://schema.org/FAQPage">
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">What is a dual name plank?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">It is a small freestanding sign printed with two names and a heart. Ours start at ₹499, in the colour you pick, made to order in Agra.</p>
      </div>
    </div>
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">Can I add a light?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">Yes. The Dual Name Plank with Light is ₹798, and the Soulmate Combo with Light is ₹899. The cell is packed with the order. Use it on a shelf, not in a hot car.</p>
      </div>
    </div>
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">Do you print a photo with the two names?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">The Dual Name Photo Frame is ₹1,899. Order it, then send the photo and confirm the two names on WhatsApp. We print the frame and the name base together.</p>
      </div>
    </div>
  </div>

  <div style="background:#e6f4f1;border:2px solid #8ecec5;padding:2rem;border-radius:0.75rem;margin:2.5rem 0;text-align:center;">
    <p style="font-size:1.25rem;font-weight:700;margin-bottom:0.5rem;color:#073f34;">Two names, one plank</p>
    <p style="margin-bottom:1.5rem;color:#334155;">From ₹499. Printed in Agra and shipped across India.</p>
    <a href="/products/home-decor-dual-name-plank" style="display:inline-block;padding:0.875rem 1.75rem;background:#0E7A66;color:#fff;border-radius:0.5rem;text-decoration:none;font-weight:700;margin:0.25rem;">Shop the Dual Name Plank</a>
    <a href="https://wa.me/919154892790" style="display:inline-block;padding:0.875rem 1.75rem;background:#16a34a;color:#fff;border-radius:0.5rem;text-decoration:none;font-weight:700;margin:0.25rem;">WhatsApp +91 91548 92790</a>
  </div>
</article>`,
    date: '2026-10-14',
    readTime: '6 min read',
    coverImage: '/images/blog/dual-name-plank.svg',
  },
]
