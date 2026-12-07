import type { Metadata } from "next";

import { PageHeader } from "@/components/site/page-header";
import { Container } from "@/components/shared/container";
import { Markdown } from "@/components/shared/markdown";
import { getSiteContent } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms that apply when you use the Divorce Starter website and document preparation services.",
  alternates: { canonical: "/terms" },
};

export default async function TermsPage() {
  const { brand, legal } = await getSiteContent();
  const content = `
## 1. Agreement to these terms

By using this website you agree to these terms. If you do not agree, please do not use the website.

## 2. No legal advice or attorney-client relationship

${brand.name} is a self-help legal document preparation service. We are not a law firm, we are not attorneys and we do not provide legal advice, represent clients in court or act as your attorney. Using this website or our services does not create an attorney-client relationship. Information on this website is general and may not apply to your situation. If you need legal advice, consult a licensed attorney in your state.

## 3. Use of the website

You may use this website for lawful purposes only. You agree not to attempt to gain unauthorized access to the website, its servers or the accounts of other users, and not to interfere with the operation of the website.

## 4. Accuracy of information

We work to keep the information on this website accurate and current. Laws, forms and filing requirements change often and vary by state and county. We make no warranties about the completeness or accuracy of the content and encourage you to confirm requirements with the relevant court or agency.

## 5. Intellectual property

The website design, logo, text and images are owned by ${brand.name} or its licensors and may not be copied or used without permission, except for the stock photography used under its respective license.

## 6. Third-party links

The website may contain links to third-party websites. We are not responsible for the content or practices of those websites.

## 7. Limitation of liability

To the fullest extent permitted by law, ${brand.name} shall not be liable for any indirect, incidental or consequential damages arising from your use of the website or services.

## 8. Changes to these terms

We may revise these terms at any time. Continued use of the website after a change means you accept the revised terms.

## 9. Contact

Questions about these terms can be sent to ${brand.email || "us through the contact page"}.
`;

  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms of" titleAccent="Use." description="Last updated: December 2026" />
      <section className="py-14 lg:py-20">
        <Container className="max-w-3xl">
          <Markdown content={content} />
          {legal.disclaimer && <Markdown content={`> ${legal.disclaimer}`} />}
        </Container>
      </section>
    </>
  );
}
