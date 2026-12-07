-- Divorce Starter · starter content
-- Run this in the Supabase SQL Editor AFTER supabase/schema.sql.
-- Safe to run again: rows that already exist are skipped, so your admin edits are kept.


-- Homepage, about, contact and SEO sections
insert into public.site_content (key, value)
values
  ('brand', $content${"name":"Divorce Starter","tagline":"Legal paperwork, made simple.","logo":"/brand/logo.png","phone":"(800) 555-0142","email":"hello@divorcestarter.com","address":"450 Lexington Avenue, Suite 2900, New York, NY 10022","hours":"Mon–Fri, 9:00 AM – 6:00 PM ET","facebook":"","instagram":"","twitter":"","linkedin":""}$content$::jsonb),
  ('hero', $content${"eyebrow":"Divorce · Immigration · Bankruptcy","title":"A fresh start begins with","titleAccent":"the right paperwork.","description":"Divorce Starter prepares court-ready divorce, immigration and bankruptcy documents for you — checked for accuracy, explained in plain English and ready to file. All online, with support at every step.","primaryCta":{"label":"Start my paperwork","href":"/contact"},"secondaryCta":{"label":"Explore our services","href":"#services"},"image":"/images/hero-main.webp","imageAlt":"Document specialists helping clients prepare legal paperwork on laptops","badges":["Court-ready forms","Plain-English guidance","100% online"]}$content$::jsonb),
  ('stats', $content$[{"value":"3","label":"Services in one place"},{"value":"100%","label":"Online, start to finish"},{"value":"1:1","label":"Support from a real specialist"},{"value":"1","label":"Flat price, no hourly billing"}]$content$::jsonb),
  ('steps', $content${"title":"How it works","description":"Three simple steps between you and a finished filing.","image":"/images/hero-celebrate.webp","imageAlt":"Clients celebrating after finishing their paperwork","items":[{"icon":"clipboard-list","title":"Tell us about your situation","description":"Answer a short guided questionnaire about your case. No legal jargon, just clear questions you can answer at your own pace."},{"icon":"file-pen","title":"We prepare your documents","description":"A document specialist prepares every form for your state and county, then checks the whole package for completeness."},{"icon":"badge-check","title":"Review, sign and file","description":"Get simple signing and filing instructions. We stay available until your paperwork is submitted."}]}$content$::jsonb),
  ('whyUs', $content${"title":"Why people choose Divorce Starter","description":"Plain-language help with the paperwork, so you can move forward with confidence.","items":[{"icon":"wallet","title":"Transparent, flat pricing","description":"One clear price per service. You know the cost before you start, with nothing added later."},{"icon":"file-text","title":"Court-ready documents","description":"Every form is prepared for your state and county and checked for completeness before it reaches you."},{"icon":"users","title":"Real people, one message away","description":"Talk to a document specialist by phone, email or chat whenever a question comes up."},{"icon":"lock","title":"Your information stays private","description":"Your details are encrypted in transit and at rest, and are never sold or shared."},{"icon":"clock","title":"Move at your own pace","description":"Save your progress and come back any time. Most clients finish their questionnaire in under an hour."},{"icon":"heart-handshake","title":"Support without the judgment","description":"Divorce, immigration and bankruptcy are stressful. We keep things calm, clear and kind."}]}$content$::jsonb),
  ('testimonials', $content${"title":"What our clients say","description":"How clients describe working with Divorce Starter.","items":[{"quote":"I was dreading the paperwork for months. Divorce Starter had every form ready for my county in a week, with instructions I could actually follow.","name":"Melissa R.","location":"Tampa, FL","service":"Divorce","avatar":"/images/people/1.webp","rating":5},{"quote":"Filing for my wife's green card felt overwhelming until someone walked me through it. Every question got a clear, patient answer.","name":"Daniel O.","location":"Houston, TX","service":"Immigration","avatar":"/images/people/2.webp","rating":5},{"quote":"They explained Chapter 7 in plain English and prepared everything the court asked for. Finally filing was a huge relief.","name":"Angela M.","location":"Columbus, OH","service":"Bankruptcy","avatar":"/images/people/3.webp","rating":5},{"quote":"Flat pricing, no surprises, and a real person picked up the phone each time I called. I recommend them to anyone who asks.","name":"Robert K.","location":"Phoenix, AZ","service":"Divorce","avatar":"/images/people/4.webp","rating":5},{"quote":"I could work on my forms late at night after the kids were asleep. Saving my progress and coming back made all the difference.","name":"Carmen S.","location":"San Diego, CA","service":"Immigration","avatar":"/images/people/5.webp","rating":5},{"quote":"The checklist told me exactly which documents to gather. Nothing came back for a missing signature.","name":"Marcus T.","location":"Atlanta, GA","service":"Bankruptcy","avatar":"/images/people/6.webp","rating":5}]}$content$::jsonb),
  ('faq', $content${"title":"Frequently asked questions","description":"Everything you need to know before you start.","items":[{"question":"Is Divorce Starter a law firm?","answer":"No. Divorce Starter is a self-help legal document preparation service. We are not attorneys and cannot give legal advice or represent you in court. We prepare your forms accurately, explain the filing process and stay available for questions about the paperwork. If your situation needs legal advice, we will tell you and help you find an attorney."},{"question":"How much does it cost?","answer":"Each service has one flat price that you see before you start, with no hourly billing and no surprise add-ons. Visit a service page for current pricing, or send us a message and we will confirm the total for your situation in writing."},{"question":"How long does the process take?","answer":"Most clients finish the questionnaire in under an hour. We then prepare and check your documents, usually within a week. Court and agency timelines vary by state and county, and we will give you a realistic estimate for your location before you start."},{"question":"Is my information kept private?","answer":"Yes. Your information is encrypted in transit and at rest, access is limited to the specialists working on your file, and we never sell or share your personal details."},{"question":"What if I get stuck or have a question?","answer":"You can reach a document specialist by phone, email or chat during business hours. We stay with you until your paperwork is filed, and we answer questions about the forms in plain language."},{"question":"Do you serve my state or county?","answer":"We prepare documents for all 50 states and tailor every form to the county where you will file. If your county has unusual local rules, we confirm the requirements before your documents are finalized."},{"question":"Can I make changes after my documents are prepared?","answer":"Yes. Every package includes a review period in which we correct or update your documents at no extra charge. Later revisions are available for a small flat fee."}]}$content$::jsonb),
  ('cta', $content${"title":"Ready to move forward?","description":"Tell us what you need and a document specialist will reply within one business day with next steps and a flat price.","buttonLabel":"Start my paperwork","buttonHref":"/contact","note":"No obligation. Free consultation."}$content$::jsonb),
  ('about', $content${"title":"A simpler way to handle","titleAccent":"life's paperwork.","intro":"Divorce Starter was started with one belief: people going through a major life change deserve a calm, affordable and honest way to get their paperwork done. We are a self-help legal document preparation service helping with Divorce, Immigration and Bankruptcy.","image":"/images/about/office.webp","imageAlt":"A bright, welcoming consultation room","missionTitle":"Our mission","mission":"To make the paperwork of life's biggest transitions clear, affordable and free of surprises. We combine experienced document specialists, state-specific know-how and plain-English guidance so you always know what comes next. We are not a law firm and do not give legal advice, but we make sure every form you file is complete, correct and ready for the clerk's window.","secondaryImage":"/images/about/handshake.webp","secondaryImageAlt":"A handshake between a client and a document specialist","valuesTitle":"What we stand for","values":[{"icon":"scale","title":"Honesty first","description":"If your case needs an attorney, we say so, even when it costs us a sale."},{"icon":"leaf","title":"A fresh start","description":"We treat every file as the beginning of something better, not just a stack of forms."},{"icon":"badge-check","title":"Accuracy, every time","description":"Every document is checked against current state and county requirements before it leaves our desk."},{"icon":"heart-handshake","title":"Kind, patient support","description":"No jargon, no judgment. Just clear answers when you need them."}]}$content$::jsonb),
  ('contact', $content${"title":"Tell us what you need","description":"Fill in the form and a document specialist will get back to you within one business day. Prefer to talk? Call us, we answer.","responseTime":"We reply within one business day."}$content$::jsonb),
  ('seo', $content${"title":"Divorce Starter — Divorce, Immigration & Bankruptcy Document Preparation","description":"Court-ready divorce, immigration and bankruptcy documents prepared for you. Flat pricing, plain-English guidance and support until you file. 100% online.","ogImage":"/og.png"}$content$::jsonb),
  ('legal', $content${"disclaimer":"Divorce Starter is a self-help legal document preparation service and is not a law firm. We are not attorneys and do not provide legal advice, represent clients in court, or act as your attorney. Information on this website is general and may not apply to your situation. If you need legal advice, please consult a licensed attorney in your state."}$content$::jsonb)
on conflict (key) do nothing;

-- Services: Divorce, Immigration, Bankruptcy
insert into public.services (slug, title, tagline, summary, description, price, timeline, image, image_alt, icon, accent, features, steps, requirements, faqs, is_active, sort_order, meta_description)
values
  ('divorce', 'Divorce', 'Uncontested divorce paperwork, handled from start to filing.', 'Complete, court-ready divorce documents for your state and county, prepared for you and explained in plain English.', '## Divorce paperwork without the guesswork

An uncontested divorce should not feel like a second job. Yet most people spend weeks trying to figure out which forms their county uses, how to describe their property, and what the clerk will reject. Divorce Starter takes that weight off your shoulders.

A document specialist prepares every form for the state and county where you will file, including your marital settlement agreement and, when children are involved, the parenting plan and support worksheets. Nothing is sent to you until it has been checked against current local requirements.

## What is included

- Petition or complaint for dissolution of marriage
- Marital settlement agreement
- Parenting plan, custody and child support forms (when needed)
- Financial affidavits and property schedules
- Waivers, summons and service documents required in your state
- Step-by-step signing and filing instructions

## Who this is for

Divorce preparation works best when both spouses agree on how to divide property and debts and, if you have children, on custody and support. If you and your spouse are on the same page, this is usually the fastest and least expensive way to file.

> We are not a law firm and cannot give legal advice. If your case involves disagreement about assets, custody or support, we will tell you honestly that you should speak with a licensed attorney.', 'From $299', 'Ready in 3–5 business days', '/images/services/divorce.webp', 'A document specialist signing court forms', 'file-text', 'navy', $content$["All state and county forms prepared for you","Marital settlement agreement drafted from your answers","Parenting plan and support forms when children are involved","Step-by-step filing instructions for your clerk's office","Unlimited revisions during your review period","Support by phone, email and chat until you file"]$content$::jsonb, $content$[{"title":"Guided questionnaire","description":"Answer plain-English questions about your marriage, property and children online. Save your progress and return any time."},{"title":"We prepare and check your forms","description":"A specialist prepares every form for your state and county, including your settlement agreement, and double-checks the package for completeness."},{"title":"You review, sign and file","description":"Receive your documents with simple signing and filing instructions. We stay available until the court accepts your filing."}]$content$::jsonb, $content$["Marriage certificate","Both spouses' full legal names, addresses and dates of birth","Date of separation","List of shared property, vehicles, accounts and debts","Children's names, dates of birth and the agreed custody and support arrangement","Both spouses' income information"]$content$::jsonb, $content$[{"question":"What is the difference between contested and uncontested divorce?","answer":"In an uncontested divorce both spouses agree on how to divide property and debts and, if there are children, on custody and support, so the court can approve the agreement without a trial. A contested divorce means at least one issue is in dispute and usually involves attorneys. Divorce Starter prepares paperwork for uncontested cases."},{"question":"Do both spouses have to sign?","answer":"In most states the filing spouse signs the petition and the other spouse signs a response or a waiver of service. Your document specialist will explain exactly what applies in your state."},{"question":"Can I use this service if we have children?","answer":"Yes. We prepare the custody, visitation and support forms your state requires, together with a parenting plan based on the arrangement you and your spouse have agreed on."},{"question":"What if my spouse will not cooperate?","answer":"If your spouse refuses to sign or disagrees on key issues, your case becomes contested. We will explain your options, and if you need legal advice we will tell you to consult a licensed attorney."},{"question":"Are there court fees on top of your price?","answer":"Yes. The court charges its own filing fee, which varies by county. Fee waivers are available in many counties for those who qualify, and we include the waiver forms on request."}]$content$::jsonb, true, 1, 'Court-ready uncontested divorce documents prepared for your state and county. Flat pricing, plain-English guidance and support until you file.'),
  ('immigration', 'Immigration', 'Family petitions, green cards and citizenship paperwork, done right the first time.', 'USCIS forms prepared and organized so your family petition, adjustment of status or naturalization package is complete before you mail it.', '## Immigration forms, prepared with care

A single missing document or an unanswered question can add months to an immigration case. Divorce Starter prepares your USCIS paperwork so the package you submit is complete, consistent and easy for an officer to review.

We help with family-based petitions (Form I-130), adjustment of status applications (Form I-485), applications for naturalization (Form N-400) and the supporting documents that go with them. You get a personalized checklist that tells you exactly what evidence to gather for your situation.

## What is included

- Every form typed, checked and organized in USCIS order
- Personalized evidence checklist for your specific case
- Affidavit of Support preparation where it is required
- Guidance on translations and affidavits for foreign documents
- Filing instructions for the correct USCIS lockbox or field office

## Who this is for

U.S. citizens and lawful permanent residents sponsoring a spouse, parent, child or sibling, people applying to adjust their status while in the United States, and permanent residents ready to apply for citizenship.

> We are not a law firm and cannot give legal advice. Immigration cases with prior deportations, certain criminal history or complicated status issues should be reviewed by a licensed immigration attorney, and we will tell you when that is the case.', 'From $399', 'Ready in 3–7 business days', '/images/services/immigration.webp', 'The Statue of Liberty against a blue sky', 'plane', 'sky', $content$["Family petition (I-130), adjustment of status (I-485) and naturalization (N-400) packages","Every form typed, checked and organized in USCIS order","Personalized document checklist for your specific case","Translation and affidavit guidance for foreign documents","Affidavit of Support prepared where required","Support while you gather evidence and after you file"]$content$::jsonb, $content$[{"title":"Tell us about your case","description":"Share who is sponsoring whom, the current immigration status and your timeline. We confirm which forms and evidence your case needs."},{"title":"We prepare your forms and checklist","description":"A specialist completes every form from your answers and gives you a checklist of supporting documents tailored to your situation."},{"title":"You assemble, sign and mail","description":"Gather your evidence, sign where indicated and mail the package to the correct address. We stay available for questions after you file."}]$content$::jsonb, $content$["Passport, birth certificate and any prior immigration documents","Proof of the qualifying family relationship, such as a marriage or birth certificate","Sponsor's proof of U.S. citizenship or permanent resident status","Proof of residence and employment history for the last five years","Two passport-style photos","Affidavit of Support and the sponsor's tax returns, where required"]$content$::jsonb, $content$[{"question":"Which forms do you help with?","answer":"We prepare family petitions (I-130), adjustment of status applications (I-485), naturalization applications (N-400), work and travel permit applications (I-765 and I-131) and Affidavits of Support (I-864). If your case needs a form you do not see here, ask us and we will tell you whether we can help."},{"question":"How long will my case take?","answer":"Processing times depend on the form, the USCIS office and your country of chargeability. We prepare your package within a week, but government processing can take many months. Always check the official USCIS processing times tool for the current estimate for your form and office."},{"question":"Can you guarantee my application will be approved?","answer":"No one can guarantee an approval, and you should be careful about anyone who does. What we do guarantee is that your paperwork is complete, accurate and consistent with the evidence you provide."},{"question":"Do I still need to attend a biometrics appointment?","answer":"Usually yes. Most applicants are scheduled for fingerprints, a photo and a signature at a USCIS Application Support Center. We explain what to bring and what to expect, and how to reschedule if you cannot attend."},{"question":"Are government fees included in your price?","answer":"No. USCIS charges its own filing fees for each form. We give you the current fee amounts and a single check or money order summary so your package is not delayed for a payment error."}]$content$::jsonb, true, 2, 'Family petitions, green card and citizenship paperwork prepared and checked by document specialists. Flat pricing and support from questionnaire to filing.'),
  ('bankruptcy', 'Bankruptcy', 'Chapter 7 and Chapter 13 paperwork prepared so you can file with confidence.', 'Complete consumer bankruptcy petition packages prepared from your financial information and organized for the court.', '## Bankruptcy paperwork, organized from day one

A consumer bankruptcy filing is one of the most document-heavy processes in the legal system. A complete package can run to dozens of pages, schedules and statements, and the court expects every one of them to be accurate and consistent.

Divorce Starter prepares your Chapter 7 or Chapter 13 paperwork from the financial information you provide: the petition, schedules of assets and debts, the statement of financial affairs, the means test forms and the creditor matrix. Everything is cross-checked so the numbers agree across the entire package.

## What is included

- Voluntary petition and all required schedules and statements
- Means test forms (Form 122A or 122C)
- Creditor matrix formatted for your court
- Paystub and tax statement summaries
- Checklist of the credit counseling and debtor education courses you must complete
- Filing instructions for your local bankruptcy court

## Who this is for

Individuals and married couples with credit card debt, medical bills, personal loans or a foreclosure who need a fresh financial start. Chapter 7 works for people who pass the means test; Chapter 13 works for people with regular income who need to catch up on a mortgage or keep property they would otherwise lose.

> We are not a law firm and cannot give legal advice or tell you which chapter is right for you. Whether to file, and under which chapter, is a decision to make with a licensed attorney or an approved credit counseling agency.', 'From $499', 'Ready in 5–7 business days', '/images/services/bankruptcy.webp', 'A small green plant growing from a pile of coins', 'wallet', 'sun', $content$["Chapter 7 and Chapter 13 petition packages","All schedules, statements and means test forms","Creditor matrix formatted for your court","Credit reports reviewed and matched to your creditor list","Course and filing checklists so nothing is missed","Support until your case is filed and the meeting of creditors"]$content$::jsonb, $content$[{"title":"Complete the credit counseling course","description":"Everyone who files must complete an approved credit counseling course within 180 days before filing. We point you to approved providers."},{"title":"Share your financial picture","description":"Use our worksheet to list income, property, debts and recent transactions. We use your credit report to make sure no creditor is left out."},{"title":"We prepare your complete package","description":"A specialist prepares and cross-checks every form, then sends you the package with signing and filing instructions for your local court."}]$content$::jsonb, $content$["Photo ID and Social Security card or number","Pay stubs and income records for the last six months (or profit and loss statement if self-employed)","Federal and state tax returns for the last two years","List of all debts, including creditor names, addresses and balances","List of property, vehicles and their approximate values","Bank and investment account statements","Certificate from an approved credit counseling course"]$content$::jsonb, $content$[{"question":"What is the difference between Chapter 7 and Chapter 13?","answer":"Chapter 7 liquidates non-exempt assets and discharges most unsecured debts, usually in a few months. Chapter 13 sets up a three to five year repayment plan for people with regular income, often to save a home from foreclosure. The right choice depends on your income, assets and goals, and is best decided with an attorney or credit counselor."},{"question":"What is the means test?","answer":"The means test compares your average household income over the six months before filing with the median income in your state. If you earn below the median you generally qualify for Chapter 7. If you earn more, the test looks at your allowed expenses to determine whether you have enough disposable income to repay some debts."},{"question":"Will I lose my home or car?","answer":"Exemption laws protect certain property, and they differ between states. Many people who file Chapter 7 keep their home and vehicle if they are current on payments and the equity is protected by an exemption. This is a question to confirm with an attorney in your state."},{"question":"Do I have to take a course?","answer":"Yes. You must complete a credit counseling course before you file and a debtor education course before your debts are discharged. Both can be done online, and we include the deadlines in your checklist."},{"question":"Can I file without an attorney?","answer":"Many people do, and the court must accept your filing. Preparing the paperwork correctly is the hard part, which is exactly what we help with. If your case is complicated, we will recommend that you speak with an attorney."}]$content$::jsonb, true, 3, 'Chapter 7 and Chapter 13 bankruptcy paperwork prepared by document specialists. Complete schedules, means test and filing instructions at a flat price.')
on conflict (slug) do nothing;

-- Blog posts
insert into public.posts (slug, title, excerpt, content, cover_image, category, tags, status, published_at, author, featured, meta_title, meta_description)
values
  ('lawyer-or-document-preparer', 'Do You Need a Lawyer or a Document Preparer?', 'The two services solve different problems. Here is a straight answer about when each one makes sense, and how to avoid paying for more than you need.', 'When you are facing a divorce, an immigration petition or a bankruptcy, one of the first questions is who should handle the paperwork. The honest answer is that it depends on your situation, not on what any particular provider wants to sell you.

## What an attorney does

A licensed attorney can give legal advice, recommend a strategy, negotiate on your behalf and represent you in court. Attorneys are essential when your case involves real disputes or legal risk.

You should talk to an attorney if any of these apply to you:

- Your spouse disagrees about property, custody or support
- There is a history of domestic violence or you fear for your safety
- You or your spouse own a business, or you have complex assets such as stock options
- Your immigration case involves a prior deportation, a criminal record or a long period of unlawful presence
- A creditor is contesting your bankruptcy or accusing you of fraud

## What a document preparer does

A legal document preparation service, like Divorce Starter, completes and organizes the forms you file. We cannot tell you what to do or argue for you in court, but we are very good at making sure every form is complete, consistent and formatted the way your court or agency expects.

A document preparer is usually the right fit when:

- You and the other party already agree on the outcome
- Your situation is straightforward and your forms are standard
- You are comfortable making your own decisions and want help with the paperwork itself
- You want a flat price instead of hourly billing

## The cost difference

Attorneys typically bill by the hour or charge a retainer of several thousand dollars. Document preparation is usually a fraction of that because the work is limited to preparing and checking forms rather than providing legal judgment.

## Getting the best of both

The two options are not mutually exclusive. Many people hire a document preparer for the forms and pay an attorney for a one-time consultation to confirm their plan. Others start with a preparer and hire an attorney only if a dispute appears.

A trustworthy provider will tell you honestly which category your case falls into. If someone promises a specific outcome or discourages you from seeking legal advice, treat that as a warning sign.

> This article is general information and is not legal advice. If you are unsure whether your case needs an attorney, a brief consultation with a licensed attorney in your state is a worthwhile investment.', '/images/blog/law-library.webp', 'General', array['Getting started', 'Legal paperwork']::text[], 'published', '2026-12-01T09:00:00.000Z', 'Divorce Starter Team', true, 'Lawyer or Document Preparer? How to Choose', 'When a legal document preparation service is enough, when you really need an attorney, and how to decide which is right for your case.'),
  ('uncontested-vs-contested-divorce', 'Uncontested vs. Contested Divorce: Which One Applies to You?', 'The difference comes down to agreement. Knowing which type of divorce you have tells you what the process will cost, how long it will take and who should handle the paperwork.', 'Every divorce is either contested or uncontested, and the difference shapes everything that follows: the cost, the timeline and whether you need an attorney. Knowing which one applies to you is the first step.

## Uncontested divorce

A divorce is uncontested when both spouses agree on every issue the court must decide:

- How property and debts are divided
- Whether spousal support is paid, and how much
- Legal and physical custody of children, if you have them
- Parenting time and child support

One spouse files the paperwork and the other signs a response or a waiver of service. Because there is nothing for a judge to decide, most uncontested divorces are approved without a hearing.

Uncontested divorces are usually faster, far less expensive and less stressful. They are also the kind of case a legal document preparation service can help with.

## Contested divorce

A divorce becomes contested when the spouses disagree on even one issue. Common sticking points are the value of the family home, a retirement account, custody schedules and the amount of support.

Contested cases generally require attorneys, may involve mediation, and can end in a trial. They often take a year or more and cost many times what an uncontested filing costs.

## What if we agree on most things?

You only need one unresolved issue to be considered contested. However, many couples resolve the last sticking points through mediation or a collaborative process and then file an uncontested divorce. Reaching full agreement before you file is almost always worth the effort.

## How long does an uncontested divorce take?

It depends on your state. Some states finalize an uncontested divorce in as little as a month, while others impose a waiting period of several months after filing. The court''s calendar in your county also matters. Court fees vary by county as well, typically from about one hundred to several hundred dollars.

## Which paperwork do you need?

An uncontested divorce generally requires a petition or complaint, a marital settlement agreement, financial disclosures, and custody and support forms when children are involved. Each state has its own forms and many counties add local rules about formatting and copies.

> This article is general information and is not legal advice. If you and your spouse disagree on any issue, or your situation involves safety concerns, speak with a licensed attorney in your state.', '/images/blog/signing-document.webp', 'Divorce', array['Divorce', 'Getting started']::text[], 'published', '2026-11-24T09:00:00.000Z', 'Divorce Starter Team', false, 'Uncontested vs. Contested Divorce, Explained', 'What makes a divorce contested or uncontested, how it changes the cost and timeline, and which paperwork you need for each.'),
  ('divorce-paperwork-checklist', 'Your Divorce Paperwork Checklist: What to Gather Before You File', 'A complete file is the fastest way through the clerk''s window. Use this checklist to collect every document and detail before you start your divorce paperwork.', 'The most common reason a divorce filing gets delayed is a missing document or a blank field on a form. Gathering everything in advance makes the process faster, cheaper and far less frustrating.

## Identity and marriage documents

- Your marriage certificate (a certified copy is usually required)
- Both spouses'' full legal names, addresses and dates of birth
- If either spouse changed their name, the documents related to that change
- Any prenuptial or postnuptial agreement

## Children

- Names and dates of birth for each child under 18
- The agreed custody and parenting time schedule
- Each spouse''s income, for the child support calculation
- Existing support orders from other cases, if any
- Information about children''s schools, childcare and health insurance

## Property and debts

Make a list of everything you and your spouse own and owe, with an approximate value for each item:

- Real estate, including the family home and any rental properties
- Vehicles, boats and other titled assets
- Bank accounts, retirement accounts, pensions and investments
- Credit cards, personal loans, medical bills and student loans
- Valuable personal property such as jewelry or collectibles

Have recent statements ready. You will need account numbers, balances and the date each account was opened.

## Income information

- Pay stubs from the last few months
- Federal and state tax returns, usually for the last two years
- Records of any self-employment income, bonuses, commissions or rental income
- Documentation of any government benefits

Most states require each spouse to complete a financial affidavit or disclosure form, and the numbers must match the supporting documents.

## Practical details

- The date you were married and the date you separated
- The county where you or your spouse currently lives, which determines where you can file
- Your spouse''s current address, so the papers can be served

## Tips for a smooth filing

Make copies of everything before you hand anything to the court. Use full legal names exactly as they appear on identification. Answer every question on every form, even if the answer is none, because blank fields are a common reason for rejection.

> This article is general information and is not legal advice. Requirements differ by state and county, so confirm the details with your local clerk''s office or a licensed attorney.', '/images/blog/paperwork-checklist.webp', 'Divorce', array['Divorce', 'Paperwork', 'Checklist']::text[], 'published', '2026-11-12T09:00:00.000Z', 'Divorce Starter Team', false, 'Divorce Paperwork Checklist Before You File', 'Every document and detail to gather before starting your divorce paperwork: marriage records, children, property, debts and income.'),
  ('family-based-petition-i-130-walkthrough', 'The Family-Based Petition (Form I-130): A Plain-English Walkthrough', 'Form I-130 is the first step for most family-based immigration cases. Learn what it does, who can file it, what evidence you need and what happens after you mail it.', 'Form I-130, the Petition for Alien Relative, is the starting point for most family-based immigration cases. It does not give anyone a green card. What it does is prove to U.S. Citizenship and Immigration Services that a qualifying family relationship exists.

## Who can file

A U.S. citizen can file for a spouse, parent, child, sibling, or fiancé under a separate petition. A lawful permanent resident can file for a spouse or an unmarried child. The status of the person filing, and their relationship to the beneficiary, determines how long the rest of the process takes.

## What the form asks for

The I-130 is mostly biographical. You provide information about yourself (the petitioner), your family member (the beneficiary), and how you are related. Have the following ready before you start:

- Both people''s full legal names, dates of birth and addresses
-- The beneficiary''s passport and prior immigration documents, including any A-number
- Your marriage certificate or the beneficiary''s birth certificate that proves the relationship
- Your proof of status: a U.S. passport, birth certificate, naturalization certificate or green card

## Evidence of the relationship

This is where most petitions run into trouble. A marriage certificate proves a marriage is legal, but for a spouse you must also show the marriage is genuine. Photos together, joint bank accounts, leases, insurance policies and affidavits from friends and family all help.

For a parent or child, a birth certificate naming both people is usually the key document. Any document not in English must be accompanied by a full translation and a translator''s certification.

## What to expect after filing

1. USCIS mails a receipt notice with a case number you can use to track your case online.
2. Many petitioners are scheduled for a biometrics appointment.
3. USCIS may request more evidence or schedule an interview.
4. If approved, the petition moves to the next stage: adjustment of status inside the United States, or consular processing abroad.

Processing times vary widely by form type and USCIS office. The official USCIS processing times tool is the best source for the current estimate for your case.

> This article is general information and is not legal advice. Cases involving prior immigration violations or criminal history should be reviewed by a licensed immigration attorney.', '/images/blog/travel-flatlay.webp', 'Immigration', array['Immigration', 'Forms', 'Family']::text[], 'published', '2026-11-05T09:00:00.000Z', 'Divorce Starter Team', false, 'Form I-130 Explained in Plain English', 'What the I-130 family petition does, who can file it, the evidence you need, and what happens after you submit it.'),
  ('adjustment-of-status-vs-consular-processing', 'Adjustment of Status vs. Consular Processing: What''s the Difference?', 'Two routes to the same green card. Which one you use depends on where the applicant is, how they entered and their immigration history.', 'After a family petition is approved, the person seeking a green card completes the process in one of two ways: adjustment of status inside the United States, or consular processing at a U.S. embassy abroad. Both end with lawful permanent residence, but the paths are very different.

## Adjustment of status

Adjustment of status is filed with USCIS using Form I-485 while the applicant is in the United States. The applicant attends a biometrics appointment and usually an interview at a local USCIS field office, and can often apply for a work permit and travel document at the same time.

The main catch is eligibility. Generally the applicant must have been inspected and admitted or paroled into the country and must have maintained lawful status, with important exceptions for immediate relatives of U.S. citizens. Applying when you are not eligible can put you at risk of removal, so this is an area where legal advice matters.

## Consular processing

Consular processing is used when the applicant lives outside the United States or is not eligible to adjust status. The case moves from USCIS to the National Visa Center, which collects fees, an Affidavit of Support and civil documents. The applicant then attends an interview at the U.S. embassy or consulate in their home country and, if approved, receives an immigrant visa to enter the United States as a permanent resident.

The applicant travels to the interview, so travel cost and time abroad are part of the planning. In many cases the person cannot enter the United States as a visitor while the case is pending.

## Side by side

- **Where it happens:** at a USCIS office in the U.S., or at an embassy abroad
- **Main forms:** I-485 for adjustment, DS-260 for consular processing
- **Work permit:** available with adjustment of status, not with consular processing
- **Travel:** adjustment applicants need advance parole to leave; consular applicants must travel to the interview
- **Timing:** depends on USCIS service centers and field offices, or on the National Visa Center and the embassy

## Which documents are the same?

Both routes require a approved petition, a medical examination by an approved doctor, police certificates where applicable, birth and marriage certificates and proof of the sponsor''s income.

> This article is general information and is not legal advice. Choosing between the two routes can have serious consequences, so confirm your eligibility with a licensed immigration attorney.', '/images/blog/airplane-wing.webp', 'Immigration', array['Immigration', 'Green card']::text[], 'published', '2026-10-27T09:00:00.000Z', 'Divorce Starter Team', false, 'Adjustment of Status vs. Consular Processing', 'The key differences between getting a green card inside the United States and at a U.S. embassy, and what each route requires.'),
  ('applying-for-us-citizenship-n-400-explained', 'Applying for U.S. Citizenship: The N-400 Paperwork, Explained', 'Naturalization is a paperwork-heavy process with strict rules. Here is what Form N-400 asks for, who qualifies and how to avoid the most common delays.', 'Applying for U.S. citizenship through naturalization means filing Form N-400. The form itself is long, and most delays come from incomplete answers or missing documents rather than from the government.

## Basic eligibility

In general, you may apply if you:

- Are at least 18 years old
- Have been a lawful permanent resident for at least five years, or three years if you are married to a U.S. citizen and meet the other requirements
- Have maintained continuous residence and been physically present in the United States for the required periods
- Have lived for at least three months in the state or USCIS district where you will apply
- Demonstrate good moral character

Time spent outside the United States, certain taxes owed and some criminal matters can affect eligibility. If any of these apply to you, speak with an immigration attorney before you file.

## What the form asks about

Be prepared to provide:

- Your green card number and the dates of every trip outside the United States in the last five years
- Where you have lived and worked for the last five years
- Information about your spouse and children, including their immigration status
- Yes or no answers to a long list of questions about your background, taxes and legal history

Answer every question honestly. Some people leave questions blank because they are unsure, which almost guarantees a delay.

## Documents to include

- A copy of both sides of your green card
- Two passport-style photos if you live outside the United States
- Your marriage certificate and your spouse''s proof of citizenship, if applying based on three years of marriage
- Tax returns and other documents requested in the form''s filing instructions for your situation
- The current filing fee, checked on the official USCIS website before you mail the form

## After you file

USCIS sends a receipt notice, schedules a biometrics appointment and then an interview. At the interview you will answer questions about your application and take the English and civics test. Some applicants qualify for accommodations or exemptions based on age and how long they have held a green card.

> This article is general information and is not legal advice. Eligibility rules have exceptions, so confirm your situation with USCIS or a licensed immigration attorney.', '/images/blog/times-square.webp', 'Immigration', array['Immigration', 'Citizenship', 'Forms']::text[], 'published', '2026-10-20T09:00:00.000Z', 'Divorce Starter Team', false, 'How to Fill Out Form N-400 for Citizenship', 'Who qualifies for naturalization, what Form N-400 asks for, which documents to include and what happens at the interview.'),
  ('chapter-7-vs-chapter-13', 'Chapter 7 vs. Chapter 13: Which Type of Bankruptcy Fits Your Situation?', 'Both chapters can eliminate debt, but they work in opposite ways. Understand the trade-offs before you decide how to file.', 'Consumer bankruptcy comes in two main varieties. Chapter 7 wipes out most unsecured debt quickly. Chapter 13 reorganizes it into a repayment plan over three to five years. Neither is better in every case, so it helps to understand how each one works.

## How Chapter 7 works

Chapter 7 is sometimes called liquidation. A trustee reviews your property, sells anything that is not protected by an exemption, and distributes the proceeds to your creditors. In practice, most people who file Chapter 7 keep all of their property because exemptions cover it.

- Usually lasts about four to six months
- Eliminates most credit card debt, medical bills and personal loans
- Does not remove student loans, most taxes or domestic support obligations
- Requires passing the means test
- Appears on your credit report for up to ten years

## How Chapter 13 works

Chapter 13 is a repayment plan. You propose a plan to repay some or all of your debts over three to five years, and at the end of the plan the remaining eligible debt is discharged.

- Lets you catch up on missed mortgage or car payments over time
- Can stop a foreclosure and protect property that is not covered by exemptions
- Requires a regular income and a budget you can realistically follow
- Has limits on how much secured and unsecured debt you can have, which are adjusted periodically
- Appears on your credit report for up to seven years

## How to choose

Chapter 7 tends to suit people whose income is below their state''s median, who have mostly unsecured debt and who are current on their home and vehicle.

Chapter 13 tends to suit people who are behind on a mortgage, who have valuable property they want to protect, or whose income is too high to pass the means test.

## What both chapters have in common

You must complete a credit counseling course before filing and a debtor education course before your debts are discharged. You must disclose all of your property, income and debts, attend a meeting of creditors, and file accurate schedules.

> This article is general information and is not legal advice. The decision to file, and under which chapter, should be made with a licensed attorney or an approved credit counseling agency.', '/images/blog/credit-card-laptop.webp', 'Bankruptcy', array['Bankruptcy', 'Getting started']::text[], 'published', '2026-11-18T09:00:00.000Z', 'Divorce Starter Team', false, 'Chapter 7 vs. Chapter 13 Bankruptcy', 'The real differences between Chapter 7 and Chapter 13 bankruptcy, including timelines, what each one eliminates and how to choose.'),
  ('chapter-7-means-test-explained', 'The Chapter 7 Means Test, Explained in Plain English', 'The means test decides whether you can file Chapter 7. It is really two comparisons: your income against your state median, then your allowed expenses against your income.', 'The means test is the gatekeeper for Chapter 7 bankruptcy. Its purpose is to reserve Chapter 7 for people who genuinely cannot afford to repay a significant part of their debt. It works in two stages.

## Stage one: compare your income to the state median

You start by calculating your current monthly income. This is the average of your income from all sources over the six full months before you file. If you are married and living together, you generally include your spouse''s income even if they are not filing.

That figure is annualized and compared with the median income in your state for a household of the same size.

- If your income is at or below the median, you pass. You are presumed eligible for Chapter 7 and you can stop here.
- If your income is above the median, you move on to stage two.

## Stage two: deduct allowed expenses

In stage two you subtract allowed expenses from your income. These are based partly on national and local standards for items like food, housing and transportation, and partly on your actual expenses, such as taxes, mandatory payroll deductions, childcare, health care, court-ordered payments and certain debt payments.

What remains is your monthly disposable income. If it is below a certain threshold, or not enough to repay a meaningful portion of your unsecured debt over five years, you can still file Chapter 7. If it is above the threshold, you are presumed to be abusing Chapter 7, and special circumstances would be needed to rebut that presumption.

## Where it is documented

The calculation is reported on Form 122A-2. Every number on the form must match your pay stubs, tax returns and the schedules in your petition, because inconsistencies are one of the most common reasons a trustee objects.

## What if I do not pass?

Failing the means test does not mean you cannot get relief. It usually means Chapter 13 is the appropriate option, where some of your debt is repaid through a plan. Some people also find that waiting a month or two, or accounting for a recent drop in income, changes the result.

> This article is general information and is not legal advice. The means test has technical rules, so have your figures reviewed by a licensed attorney or a bankruptcy document preparer before you file.', '/images/blog/finance-dashboard.webp', 'Bankruptcy', array['Bankruptcy', 'Chapter 7', 'Means test']::text[], 'published', '2026-10-08T09:00:00.000Z', 'Divorce Starter Team', false, 'The Bankruptcy Means Test in Plain English', 'How the Chapter 7 means test works step by step, what income and expenses count, and what happens if you do not pass.'),
  ('rebuilding-credit-after-bankruptcy', 'Rebuilding Your Credit After Bankruptcy: A 12-Month Plan', 'A bankruptcy stays on your report for years, but your credit can start recovering right away. Here is a month-by-month plan to get back on solid ground.', 'Bankruptcy is designed to be a fresh start, and that includes your credit. Recovery does not happen overnight, but with steady habits most people see real improvement within the first year.

## Months 1 to 3: get organized

- **Review your credit reports** from all three major bureaus. Every debt that was discharged should show a zero balance. Dispute any account that still shows a balance.
- **Open a new bank account** if your old one was closed, and set up direct deposit.
- **Build a written budget** around your actual income, with a line for savings.
- **Start an emergency fund**, even a small one. A cushion is what keeps a car repair from turning into new debt.
- **Complete your debtor education course** if you have not already, so your discharge is not delayed.

## Months 4 to 6: add positive information

Credit scores respond to what you do now, not only to what happened before. You need new, positive activity on your report.

- **Open a secured credit card.** You deposit a small amount as collateral and use the card lightly. Choose one that reports to all three bureaus and has no annual fee.
- **Become an authorized user** on a family member''s card with a long, clean payment history.
- **Pay every bill on time**, including rent and utilities. Payment history is the largest factor in your score.
- **Keep balances low.** Using under a third of your available credit is a good target, and under a tenth is even better.

## Months 7 to 12: build a track record

- **Ask for a credit line increase** or graduate from a secured to an unsecured card after six to twelve months of on-time payments.
- **Avoid payday loans and high-interest finance offers** that target people after bankruptcy.
- **Check your reports again** every few months and confirm that discharged debts remain at zero.
- **Wait before taking on a large loan.** Many lenders work with people two years after a Chapter 7 discharge, and better terms follow a longer clean history.

## How long does the record last?

A completed Chapter 7 can remain on your credit report for up to ten years and a Chapter 13 for up to seven. Its effect fades well before that, especially as new positive accounts are added.

> This article is general information and is not legal or financial advice. For guidance specific to your situation, speak with a nonprofit credit counselor.', '/images/blog/plant-coins-jar.webp', 'Bankruptcy', array['Bankruptcy', 'Credit']::text[], 'published', '2026-09-29T09:00:00.000Z', 'Divorce Starter Team', false, 'Rebuild Your Credit After Bankruptcy', 'A practical month-by-month plan for rebuilding credit after a Chapter 7 or Chapter 13 bankruptcy.')
on conflict (slug) do nothing;
