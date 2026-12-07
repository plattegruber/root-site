---
title: How to review your dental website with ChatGPT (and what it cannot see)
date: 2026-12-06
excerpt: 'Yes, ChatGPT, Claude or Gemini can review a dental website for free. Eight prompts that walk your site as a patient, and the four things it cannot see.'
related:
  - how-to-tell-if-your-dental-website-is-doing-its-job
  - will-chatgpt-and-gemini-send-you-patients
  - dental-practice-new-patient-page
faq:
  - q: 'Can ChatGPT review my dental website?'
    a: 'Yes. Give ChatGPT, Claude or Gemini your website address, or paste the text of a page, and ask it to walk the site as one specific patient, quoting the words it sees. It reads text, so it can judge clarity, missing answers and misleading button labels. It cannot tap a button, see the phone layout or time a page load, so check each finding on a real phone before you act on it.'
  - q: 'Is there a free dental website audit tool?'
    a: 'Yes, several. Google PageSpeed Insights measures speed for free. Most "free dental website audit" pages from marketing vendors are request forms that end in an emailed report and a sales conversation. Dental Website Review, a free ChatGPT app from root., opens the site in a phone-sized browser and reviews it as eight kinds of patient without asking for an email.'
  - q: 'What can an AI assistant not see on my website?'
    a: 'Four things. Menus and forms that only appear after JavaScript runs, so a page can look thinner than it is. Whether a Call or Book button works, because the assistant never taps. The phone layout, unless you tell it the screen width, and even then it is guessing. And page speed, which needs a measurement, not a reading. Each of those is a two-minute check on your own phone.'
  - q: 'How do I check my dental website on my phone?'
    a: "Open the homepage on your phone with wifi off. Tap the phone number and see whether the dialer opens with the right number. Look for Call and Book on the first screen before scrolling. Follow the booking button and stop before you submit. Find the after-hours instructions, the insurance answer and the dentist's photo. Write down the first check that stalls; that is the fix."
  - q: 'Does Dental Website Review need a login or any patient information?'
    a: "No. It reads public pages only, never logs in, never submits a form or books an appointment, and should not be given patient information. It masks phone numbers and email addresses in what it reports and does not give legal advice. It is free and asks for nothing except the practice's web address."
---

Yes. ChatGPT, Claude or Gemini can review a dental website for free: give the assistant your address or paste a page's text, ask it to walk the site as one specific patient, and make it quote what it saw. It reads words, not screens, so every finding needs a hand check on a real phone.

Three layers follow: prompts for any assistant, the hand check, and a free ChatGPT app we built that does the browser part. Our service appears once, at the end.

## What should I paste into ChatGPT to review my dental website?

Paste the address of your homepage and one prompt that names a patient, a device and a rule: quote what you see, and say "not visible to me" instead of guessing. The patient matters more than the wording. "Review my website" produces generic advice. "You have a toothache at 9 p.m." produces a finding.

If the assistant says it cannot open the page, paste the page's text instead. OpenAI's help page for workspaces on cached search says a specific address "may fail to retrieve" and suggests pasting the relevant text; any assistant can hit the same wall on a site that blocks crawlers. Copy the visible text of the homepage, contact, new patient and emergency pages, one at a time.

Here are the eight prompts. Replace the address in brackets.

**1. The patient in pain.** "Open [yourpractice.com] and read it as a patient with a toothache at 9 p.m. on a phone. Tell me, step by step, what you would tap to reach a dentist tonight, quoting the exact words you see at each step. Where do you get stuck? If something is not visible to you, say so rather than guessing."

**2. The family checking insurance.** "Read [yourpractice.com] as a parent with Delta Dental PPO choosing a dentist for two children. Find whether this practice is in network, whether it accepts new patients, whether it sees children, and how to book. For each, quote the sentence that answers it, or say the page does not answer it."

**3. The nervous patient.** "Read [yourpractice.com] as someone who has avoided the dentist for six years. Find the dentist's name and photo and what a first visit involves. Quote anything that would reassure this patient, and say whether it is specific to this practice or could appear on any dental website."

**4. The older patient on a phone.** "Assume I am reading [yourpractice.com] on a phone 390 pixels wide with large text turned on. From the text as delivered, list what a patient would meet first, before scrolling. Is there a phone number, an address, and anything about parking or the entrance? Say what you cannot know without seeing the rendered page."

**5. The button check.** "List every button and link on the homepage and contact page of [yourpractice.com] that asks a patient to do something. For each, quote its label, say what the words promise (a reserved time, a request, a call), and say whether the surrounding text explains what happens next and how soon."

**6. The plain-words check.** "Read the homepage and one service page of [yourpractice.com]. List phrases a patient would not understand or that could appear on any dental website. Suggest a plainer rewrite for each that keeps every fact and adds none."

**7. The full walk.** "Review [yourpractice.com] as eight patients in turn: someone in pain, a family checking insurance, a nervous patient, someone considering cosmetic work, someone who wants to book now, an older patient, someone checking cost, and someone who wants answers online. For each, give a verdict (works, friction, blocked), what you saw and on which page, and whether that is observed or your judgment. End with the three things to fix first. No score."

**8. The honesty prompt.** "List everything about [yourpractice.com] you could not verify from the text: whether tap-to-call works, how the page looks on a phone, how fast it loads, whether the form reaches the office, whether the booking link opens the right practice. I will check those by hand."

Run prompt 8 every time. It turns the assistant's blind spots into your checklist.

## What can ChatGPT, Claude and Gemini not see on a website?

They read the page's text as the server sends it, so four things are invisible to them: menus and forms built by JavaScript, whether a button works, how the page lays out on a phone, and how fast it loads. Google's own AI Mode said as much when we asked it on 6 December 2026 whether ChatGPT can review a dental website: it "does not automatically inspect a live rendered webpage on its own."

- **JavaScript menus and forms.** If your site builder draws the menu or the booking form after the page loads, the assistant may report that there is no booking form. Before you believe a "missing" finding, look yourself.
- **Taps.** The assistant can see the words "Call now." It cannot tap them, so it cannot tell whether the link opens the dialer with the right number, or whether the number is an image that does nothing.
- **Phone layout.** Unless you give it a screen width, the assistant has no idea what is on the first screen. Even then it is reasoning from text order, not looking. Prompt 4 is a hint, not a measurement.
- **Speed.** Nothing in a text read says whether the page took one second or eight. Google's threshold is a main image or heading within 2.5 seconds, measured at pagespeed.web.dev; the usual causes are in [why dental websites are slow](/writing/why-your-dental-website-is-slow).

So every finding gets a hand check on a real phone, wifi off:

| The assistant said                        | Your two-minute check                                                                                                                               |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| "No phone number on the first screen"     | Open the homepage. Is Call visible before you scroll? Tap it. Does the dialer open with the office number?                                          |
| "No booking form found"                   | Find the booking button. Follow it and stop before submitting. Does it open your practice, and does the label match what happens (book or request)? |
| "No emergency or after-hours information" | Search the site for "emergency" and "after hours". Is there an instruction a patient could follow at 9 p.m.?                                        |
| "Insurance answer is vague"               | Read the insurance paragraph the way your front desk says it on the phone. Does it name plans, or say "most insurance"?                             |
| "Dentist's biography is generic"          | Open the team page. Is there a current photo, a name and something only this dentist could say?                                                     |

If a finding survives the hand check, it is real. If not, the assistant read a thin version of the page, which matters too: the assistants patients use to [find a dentist](/writing/will-chatgpt-and-gemini-send-you-patients) read it the same way.

## Are free dental website audit tools any better?

Generic audit tools measure the machine side of a website, not the patient side, and most of the "free dental website audit" pages we found are lead forms. Google PageSpeed Insights is the honest exception: it measures speed, not whether a patient can book.

Doctible's free website audit, for example, is requested through a form with an email field and delivered by its staff, covering mobile-friendliness, speed, SEO and security (checked 6 December 2026). Dental Economics' ten-step audit checklist, written by a marketing agency's vice president, covers title tags, heading tags, image file names and schema markup, and ends by recommending a dental marketing company. None of that is wrong. It is just not the question. A site can pass every technical check and still leave a patient in pain with nothing to do tonight.

The patient-side questions are the ones your front desk already knows: can they call, what happens after hours, can they book, will their insurance work, who is the dentist. That is the [five-check test](/writing/how-to-tell-if-your-dental-website-is-doing-its-job) in our free guide, and it is what the prompts above are built from.

## What does the Dental Website Review app in ChatGPT do differently?

Dental Website Review is a free ChatGPT app we built. It gives ChatGPT the tools a plain prompt lacks: it maps your site, reads the pages a patient would, opens them in a real phone-sized browser, and checks the eight patient journeys, naming the page and quoting what it saw. It asks for nothing except the practice's web address.

What it adds to the paste-a-prompt method, from its source:

- **A phone-sized browser.** Pages are rendered at 360 and 390 pixels wide, and once at desktop width. It reports whether Call and Book are on the first screen, whether anything overflows, whether tap targets are big enough, and which forms only appear after JavaScript runs.
- **The pages a patient reads, in order.** It starts from your menu as delivered, then contact, new patients, emergency, insurance, team and services, following links from there. A "not found" finding names any sitemap address that suggests the page exists elsewhere.
- **The eight patients.** Someone in pain, a family choosing a dentist, a nervous patient, someone considering cosmetic work, someone who wants to book now, an older patient, someone checking insurance and cost, and someone who wants answers online. Each gets a verdict, a short walk in that patient's shoes, and the findings that matter to them.
- **Quotes, not scores.** Every finding says which page, what was observed, and whether the point is a measurement or a judgment. There is no score, because a score hides the thing you need to know.
- **Trackers on sensitive pages.** It flags advertising and analytics scripts on pages where patients type health or insurance details, a privacy question for your adviser, not legal advice from a chatbot.
- **Links checked the way a browser would.** Some scheduling vendors refuse automated visits that a patient's browser would pass, so a failed check means "confirm it on a phone," not "broken."

What it does not do: it reads public pages only, never logs in, never submits a form or books anything, masks phone numbers and email addresses in what it reports, does not promise rankings, and does not measure speed unless a speed service has been configured, so a blank there means "not tested," not "slow."

To run it, [open Dental Website Review in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6ae17d8d2e0c819192fcaad617d0d394) and ask: "Review my dental practice website: yourpractice.com." You can also ask for one thing, such as "Is my site easy to use on a phone?" The [app's page](/dental-website-review) lists what it looks at and what it leaves alone, and it sits with the PDF guide and ProofQL on our [free resources page](/free-resources).

The hand check still applies. The app can see that Call is on the first screen and carries a phone number; only you can confirm that the number rings the front desk.

## What do I do with the findings?

Pick one finding, fix it, and repeat the same patient task to confirm it. Any of these methods hands you more problems than you can fix in a week, and a forty-item list is how website fixes stall.

Choose by what most affects the patient's next decision, in this order:

1. **It blocks the next step.** A wrong number, a dead booking link, a request that never reaches the office.
2. **It creates the wrong expectation.** "Book now" on a form that only sends a request.
3. **It hides a useful answer.** The after-hours instructions or the insurance policy exist but are hard to find.

Then write the one finding down the way the worksheet in our free guide does: the page, the date and device, the patient's question, what you tried, what happened, what should happen, the evidence (a screenshot or the assistant's quote), who owns it, and the result after checking again. One sheet like that can go to your current website provider, or the next one. If the finding is on your new patient page, [this post](/writing/dental-practice-new-patient-page) lists what belongs there.

When the fix is live, run the same prompt, or the app, again. A change nobody re-tested is a guess.

## If you would rather someone did the whole thing

Two free options, then one paid one. The app above is the self-serve version. Or send your website through the contact form on our homepage and Platte, who runs root., goes through the public patient journey by hand and tells you what to fix first. Neither obliges you to anything.

The paid option is the website itself. root. is a one-person dental web agency for independent, dentist-owned practices in the United States: a custom site, copywriting, hosting, updates whenever needed and Google Business Profile management for $249 a month, flat, with no setup fee and no contract. While the founding offer is open, the first 10 independent practices get the complete service for $100 a month. It is remote, it is one person, and it is for solo practices only; multi-location groups should look elsewhere. The details are on [what's included](/whats-included).
