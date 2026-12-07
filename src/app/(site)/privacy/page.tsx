import type { Metadata } from "next";

import { PageHeader } from "@/components/site/page-header";
import { Container } from "@/components/shared/container";
import { Markdown } from "@/components/shared/markdown";
import { getSiteContent } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Divorce Starter collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy" },
};

export default async function PrivacyPage() {
  const { brand } = await getSiteContent();
  const content = `
## 1. Information we collect

When you contact us through this website we collect the information you choose to provide, such as your name, email address, phone number and the details you include in your message. We also collect basic technical information, such as your browser type and pages visited, to keep the site secure and working properly.

## 2. How we use your information

We use your information to respond to your enquiry, to prepare the documents you request, to provide customer support and to improve our services. We do not sell your personal information to anyone.

## 3. Sharing with third parties

We share information only with service providers who help us operate this website and our business, such as hosting, email and storage providers. These providers are bound to keep your information confidential and secure.

## 4. Data storage and security

Your information is stored with our service providers in encrypted form in transit and at rest. Access is limited to the team members who need it to handle your request. No method of transmission over the internet is completely secure, but we work hard to protect your data using industry-standard practices.

## 5. Cookies

This website uses a small number of cookies that are strictly necessary for it to function, such as keeping an administrator signed in. We do not use advertising cookies.

## 6. Your choices

You may ask us to correct or delete the personal information we hold about you at any time. Email us at ${brand.email || "the address on our contact page"} and we will respond within a reasonable timeframe.

## 7. Changes to this policy

We may update this policy from time to time. When we do, we will post the revised policy on this page with an updated effective date.

## 8. Contact us

If you have questions about this policy, please ${brand.phone ? `call ${brand.phone} or ` : ""}email ${brand.email || "us through the contact page"}.
`;

  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy" titleAccent="Policy." description="Last updated: December 2026" />
      <section className="py-14 lg:py-20">
        <Container className="max-w-3xl">
          <Markdown content={content} />
        </Container>
      </section>
    </>
  );
}
