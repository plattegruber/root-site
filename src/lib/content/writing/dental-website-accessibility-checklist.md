---
title: 'Can Every Patient Use Your Dental Website? Five Accessibility Checks to Try.'
date: 2026-12-07
excerpt: 'Test your dental website with a keyboard, larger text, and its actual booking forms. Five practical accessibility checks, plus what to ask your website provider to fix.'
faq:
  - q: 'How can I check my dental website for accessibility?'
    a: 'Start with five tasks: navigate using only a keyboard, enlarge the page, check text contrast, inspect appointment forms, and follow links to external booking and intake tools. Record any barriers and have a qualified accessibility reviewer evaluate the site more thoroughly.'
  - q: 'Does an accessibility widget make a dental website accessible?'
    a: 'Its presence does not establish accessibility. The underlying pages, controls, forms, and complete patient journeys still need evaluation and any necessary repairs.'
  - q: 'Does passing an automated accessibility scan mean my website is compliant?'
    a: 'No. Automated tests identify some issues, but knowledgeable human evaluation is needed to assess conformance with accessibility standards. Legal obligations are a separate question for qualified counsel.'
related:
  - dental-website-design-complete-guide
  - how-to-tell-if-your-dental-website-is-doing-its-job
  - dental-practice-new-patient-page
---

Open your dental website on a laptop. Find the appointment button.

Now put your mouse away.

Can you get to that button using the keyboard? Can you tell when you've reached it? Can you open the appointment form, choose an option, and get back out?

If not, you've found something worth fixing. And you haven't had to install anything, buy a report, or understand a line of code.

Accessibility can sound like a technical subject that belongs to your website company. It is technical, but the reason to care isn't.

A patient with low vision wants to read your hours. A patient with limited use of their hands wants to request an appointment. A blind patient using a screen reader wants to know which form field asks for their phone number.

They have the same questions as your other patients. Your website needs to let them find the same answers.

Here are five checks I'd run on a dental practice website. They won't tell you whether the whole site is accessible. They will give you something more useful than a vague instruction to "improve accessibility": a specific problem you can hand to the person who maintains it.

## 1. Try to make an appointment without a mouse

Start on your homepage on a computer. Click somewhere that isn't a link, then put the mouse aside.

Press Tab repeatedly. Each press should generally move you to the next interactive part of the page. Use Shift + Tab to go backward, Enter to follow a link, and Enter or Space to activate a button.

Try to get from the homepage to your new patient information and then to the appointment form.

Look for three things:

- Can you tell which link or button is selected? There should be a visible indication, often an outline.
- Can you reach the menu, appointment link, and other important controls in a sensible order?
- If a menu or dialog opens, can you use its controls and leave it again using the keyboard?

An outline that appears around a button only when you use the keyboard is not a design mistake. It's how someone knows where they are.

If you get stuck in the navigation, don't write "keyboard accessibility needs work." Write down exactly what happened: "On the homepage, I opened the mobile menu with the keyboard, but couldn't reach the New Patients link."

That's a bug someone can reproduce.

Some browsers or operating systems have keyboard-navigation settings that affect which controls Tab reaches. If the behavior is unexpected, have your developer repeat the test with full keyboard navigation enabled.

## 2. Make the text much bigger

With the site open on a laptop, increase the browser zoom to 200%. You can usually do this with Ctrl and + on Windows or Command and + on a Mac.

Then check your hours, insurance information, and appointment options.

The words should get bigger without disappearing behind a button, falling outside their containers, or becoming impossible to read. Try a narrow browser window, too. Ordinary paragraphs should wrap rather than make you scroll sideways to finish every line.

On a phone, see what happens when you enlarge text or zoom using the available browser or device controls. Pay attention to the sticky call and booking bar if your website has one. Does it take over the screen or cover something you need?

A small sentence about insurance can become three lines at a larger text size. The website needs to make room for it.

If your designer tells you that the page is supposed to look a certain way at one screen size, ask how it is supposed to work for someone who needs larger text. Both questions matter.

## 3. Read the information that's hardest to see

I wouldn't start with the big headline. I'd start with the little things.

Office hours in the footer. The address over a photograph. The gray text under the appointment form. The insurance disclaimer. The link that looks exactly like the words around it.

These are often the parts of a dental website carrying the most useful information.

If you struggle to distinguish the text from its background, make a note. Ask your developer to measure the actual contrast instead of deciding by eye. The [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) include contrast criteria; ordinary text generally needs at least a 4.5:1 contrast ratio at Level AA, with different criteria for large text and certain other elements.

Also check whether important information is communicated by color alone. A form that marks a field red without saying what's wrong is asking patients to infer the problem.

There is no need for your site to be black and white. Your practice can have a distinctive visual identity and readable text at the same time.

One more thing: if your office hours or a notice about a closure are posted as an image, put the same information in ordinary page text. A screen reader needs an equivalent way to get those details, and patients should be able to enlarge the words without enlarging a picture of the words.

## 4. Check the appointment form, including what happens when something goes wrong

Open the form a patient would use to request an appointment.

Can you tell what each field asks for before entering anything? Is it clear which fields are required? If a field has instructions, are they still available while you're filling it in?

A label that disappears when someone begins typing is easy to lose track of. And a field labeled only with an asterisk doesn't tell everyone what information belongs there.

Then arrange an approved test with your front desk or website provider. Use dummy data in a test environment or an agreed test process, not a real patient's information. Don't book a live appointment or send an unnecessary request just to try an error.

Have the person testing leave a required field empty or use an invalid value. Check whether the form explains the specific mistake, makes it easy to find and correct, and preserves other entries where appropriate. Check that the success message explains what happened and what the patient should expect next.

If a request still needs staff confirmation, the form should not imply the appointment is already booked.

Ask your developer to verify that labels, instructions, errors, and confirmation messages also work with assistive technology. You can't establish that just by looking at the screen.

The W3C's [accessible forms tutorial](https://www.w3.org/WAI/tutorials/forms/) is a useful reference for this work.

## 5. Don't stop at the edge of your own website

A patient doesn't care that your appointment scheduler was built by another company.

They tapped a button on your website to get there. To them, it's one task.

Try following the actual links to your booking service, digital intake forms, patient portal, and any downloadable instructions. Use the same keyboard and zoom checks on the destination where you can, without entering patient information or creating a real appointment.

A beautiful, accessible homepage isn't much consolation when the calendar that follows it can't be operated with a keyboard.

If the problem is in a third-party tool, identify who can fix it. Your website developer may need to work with the scheduler's support team, or your practice may need to consider a different tool. Publish an accessible alternative way to contact the office while the barrier is being addressed. That alternative helps patients now; it isn't a reason to leave the original barrier in place indefinitely.

The same applies to PDFs. If patients need to read instructions or complete a document before their visit, ask your provider to check the document itself, not just the page linking to it.

## What to send your website company

If you find a problem, you don't need to diagnose it.

Here's an example of the kind of note I'd want to receive:

> On the new patient page, using Chrome on a laptop, I can Tab to the appointment button and open the form. After that, I can't reach the appointment-type selector using the keyboard. Please check the complete appointment request flow, including the external scheduler, and tell us what changed and how you retested it.

Include the page address, device or browser, the task you were attempting, and what stopped you. Add a screenshot if it helps explain the problem. Don't include patient information.

Start with a barrier that prevents someone from reaching you or completing a task. Ask for a fix and a repeat of the same test on the live site.

## Five checks aren't an accessibility audit

The [W3C's Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/) are a good place to learn more. They're intentionally preliminary. Passing them doesn't establish that a website meets WCAG or that people with disabilities can complete every task.

Automated scans are useful, too. But the W3C's [evaluation guidance](https://www.w3.org/WAI/test-evaluate/) makes clear that tools alone cannot establish accessibility.

Ask for a proper review against an agreed technical standard, such as WCAG 2.2 Level AA. It should include representative pages and complete patient tasks, knowledgeable manual and assistive-technology testing, and input from people with disabilities where possible.

If someone sells you an accessibility widget or a certificate, ask what actual barriers were investigated and repaired. A badge on a page doesn't answer that question.

This article is about finding usability barriers, not determining legal compliance. Have qualified counsel address the legal obligations that apply to your practice.

And ask who will keep checking after the site changes. A new booking integration, a redesigned menu, or an update to your forms can introduce a barrier that wasn't there last month.

## A patient should be able to reach your practice

If you have fifteen minutes this week, try the keyboard test and the larger-text test on your homepage and appointment path. Make a note of the first thing that doesn't work. That is a useful start.

For a broader check of how your website serves patients, I've written [a practical guide to evaluating a dental website](/writing/how-to-tell-if-your-dental-website-is-doing-its-job).

And if you'd like another pair of eyes on your site, [send me the address](/#contact). We can start with what a patient is trying to do, rather than what a report says your score is.
