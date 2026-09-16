import Link from "next/link";

export default function Terms() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Navigation */}
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            Locked In<span className="text-[var(--locked-in-blue)]">.</span>
          </Link>

          <nav className="flex items-center gap-6 text-sm text-zinc-300">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy
            </Link>

            <Link href="/support" className="transition hover:text-white">
              Support
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              Terms & Conditions
            </Link>
          </nav>
        </div>
      </header>

      {/* Terms of Use */}
      <main className="mx-auto max-w-4xl px-6 py-16 sm:py-24">
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-[var(--locked-in-blue)]">
            Legal
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Terms of Use
          </h1>

          <p className="mt-4 text-zinc-400">
            Last updated: September 15, 2026
          </p>
        </div>

        <div className="space-y-12 text-zinc-300">
          {/* 1 */}
          <section>
            <h2 className="text-2xl font-semibold text-white">
              1. Acceptance of Terms
            </h2>

            <p className="mt-4 leading-8">
              These Terms of Use ("Terms") govern your access to and use of
              Locked In ("Locked In," "we," "our," or "us"), including the
              Locked In mobile application and related services.
            </p>

            <p className="mt-4 leading-8">
              By creating an account or using Locked In, you acknowledge that
              you have read, understood, and agree to be bound by these Terms.
              If you do not agree to these Terms, you may not create an account
              or use Locked In.
            </p>

            <p className="mt-4 leading-8">
              By creating an account, you also agree to comply with our
              Community Guidelines and the rules regarding user-generated
              content described below.
            </p>
          </section>

          {/* 2 */}
          <section>
            <h2 className="text-2xl font-semibold text-white">
              2. Eligibility and Accounts
            </h2>

            <p className="mt-4 leading-8">
              You must meet the minimum age required to use Locked In in your
              jurisdiction. Locked In is not intended for children who are not
              legally permitted to use the service.
            </p>

            <p className="mt-4 leading-8">
              When creating an account, you agree to provide accurate
              information and to keep your account information reasonably
              current.
            </p>

            <p className="mt-4 leading-8">
              You are responsible for maintaining the security of your account
              credentials and for activity that occurs through your account.
              You should notify us if you believe your account has been
              accessed or used without authorization.
            </p>
          </section>

          {/* 3 */}
          <section>
            <h2 className="text-2xl font-semibold text-white">
              3. Community Guidelines
            </h2>

            <p className="mt-4 leading-8">
              Locked In includes social features that allow users to create
              profiles, publish posts, write comments, and interact with other
              users. We expect users to treat one another respectfully.
            </p>

            <p className="mt-4 leading-8">
              Locked In has zero tolerance for objectionable content and
              abusive behavior. You may not use Locked In to create, upload,
              post, transmit, or distribute content that is unlawful,
              threatening, abusive, harassing, hateful, sexually explicit,
              excessively violent, or otherwise objectionable.
            </p>

            <p className="mt-4 leading-8">
              You may not use Locked In to harass, bully, threaten, intimidate,
              stalk, or target another person.
            </p>

            <p className="mt-4 leading-8">
              You may not use Locked In to promote hatred or violence against
              individuals or groups based on protected characteristics.
            </p>

            <p className="mt-4 leading-8">
              You may not impersonate another person, organization, or entity
              or otherwise misrepresent your identity or affiliation.
            </p>

            <p className="mt-4 leading-8">
              You may not use Locked In to spam users, distribute scams,
              distribute malicious links or software, or otherwise interfere
              with the normal operation of the service.
            </p>
          </section>

          {/* 4 */}
          <section>
            <h2 className="text-2xl font-semibold text-white">
              4. User-Generated Content
            </h2>

            <p className="mt-4 leading-8">
              Locked In allows users to submit content, including profile
              information, posts, comments, and other material made available
              through social features ("User Content").
            </p>

            <p className="mt-4 leading-8">
              You are responsible for the User Content you submit and for
              ensuring that it complies with these Terms and applicable law.
            </p>

            <p className="mt-4 leading-8">
              You must not submit User Content that violates the rights of
              another person or entity, including intellectual property,
              privacy, publicity, or other legal rights.
            </p>

            <p className="mt-4 leading-8">
              By submitting User Content to Locked In, you grant Locked In a
              non-exclusive, worldwide, royalty-free license to host, store,
              reproduce, display, and distribute that content as reasonably
              necessary to operate and provide the service.
            </p>

            <p className="mt-4 leading-8">
              This license does not transfer ownership of your User Content to
              Locked In. You retain ownership of content you create, subject to
              the rights granted to Locked In under these Terms.
            </p>
          </section>

          {/* 5 */}
          <section>
            <h2 className="text-2xl font-semibold text-white">
              5. Reporting and Blocking
            </h2>

            <p className="mt-4 leading-8">
              Locked In provides tools that allow users to report objectionable
              content and users who may violate these Terms or our Community
              Guidelines.
            </p>

            <p className="mt-4 leading-8">
              Users may also block other users through functionality provided
              within the application.
            </p>

            <p className="mt-4 leading-8">
              Reports may be reviewed by Locked In and may result in actions
              including content removal, account restrictions, suspension, or
              termination.
            </p>

            <p className="mt-4 leading-8">
              You agree not to abuse the reporting system by knowingly
              submitting false, fraudulent, or malicious reports.
            </p>
          </section>

          {/* 6 */}
          <section>
            <h2 className="text-2xl font-semibold text-white">
              6. Content Moderation
            </h2>

            <p className="mt-4 leading-8">
              Locked In uses automated moderation systems to help identify
              potentially inappropriate or unsafe content submitted through
              social features.
            </p>

            <p className="mt-4 leading-8">
              Content that violates these Terms or our Community Guidelines may
              be rejected, removed, or otherwise restricted.
            </p>

            <p className="mt-4 leading-8">
              We may take action against accounts that repeatedly or seriously
              violate these Terms, including restricting access to features,
              suspending accounts, or permanently terminating accounts.
            </p>

            <p className="mt-4 leading-8">
              Moderation systems may not identify every violation. Users are
              encouraged to report content or behavior that they believe
              violates these Terms.
            </p>
          </section>

          {/* 7 */}
          <section>
            <h2 className="text-2xl font-semibold text-white">
              7. Prohibited Uses
            </h2>

            <p className="mt-4 leading-8">
              You agree not to use Locked In to:
            </p>

            <div className="mt-6 space-y-3 leading-8">
              <p>• Violate any applicable law or regulation.</p>
              <p>• Harass, threaten, abuse, or intimidate other users.</p>
              <p>• Post hateful, sexually explicit, or excessively violent content.</p>
              <p>• Promote or facilitate violence or illegal activity.</p>
              <p>• Impersonate another person or entity.</p>
              <p>• Distribute spam, scams, malware, or malicious links.</p>
              <p>• Infringe another person's intellectual property or privacy rights.</p>
              <p>• Attempt to gain unauthorized access to accounts or systems.</p>
              <p>• Interfere with or disrupt the operation of Locked In.</p>
              <p>• Abuse, manipulate, or intentionally misuse moderation or reporting systems.</p>
            </div>
          </section>

          {/* 8 */}
          <section>
            <h2 className="text-2xl font-semibold text-white">
              8. Fitness and Nutrition Information
            </h2>

            <p className="mt-4 leading-8">
              Locked In provides tools for tracking workouts, nutrition, body
              measurements, and fitness-related information.
            </p>

            <p className="mt-4 leading-8">
              Locked In is not a medical provider and does not provide medical
              advice, diagnosis, treatment, or individualized medical care.
            </p>

            <p className="mt-4 leading-8">
              Information provided through Locked In should not be considered a
              substitute for professional medical, nutritional, or fitness
              advice.
            </p>

            <p className="mt-4 leading-8">
              You are responsible for determining whether an activity or
              information is appropriate for your individual circumstances. If
              you have questions about your health, exercise, nutrition, or
              medical condition, consult an appropriately qualified
              professional.
            </p>
          </section>

          {/* 9 */}
          <section>
            <h2 className="text-2xl font-semibold text-white">
              9. Intellectual Property
            </h2>

            <p className="mt-4 leading-8">
              Locked In and its software, design, branding, graphics, features,
              and other original materials are owned by or licensed to Locked
              In and are protected by applicable intellectual property laws.
            </p>

            <p className="mt-4 leading-8">
              Except as expressly permitted by these Terms, you may not copy,
              modify, distribute, sell, lease, reverse engineer, or otherwise
              exploit any part of Locked In without permission.
            </p>
          </section>

          {/* 10 */}
          <section>
            <h2 className="text-2xl font-semibold text-white">
              10. Account Suspension and Termination
            </h2>

            <p className="mt-4 leading-8">
              You may stop using Locked In at any time and may delete your
              account using the account deletion functionality provided within
              the application.
            </p>

            <p className="mt-4 leading-8">
              Locked In may restrict, suspend, or terminate your account if you
              violate these Terms, our Community Guidelines, applicable law, or
              if necessary to protect users, the service, or the security of
              Locked In.
            </p>

            <p className="mt-4 leading-8">
              Serious or repeated violations may result in permanent
              termination of an account.
            </p>

            <p className="mt-4 leading-8">
              Following termination, provisions of these Terms that by their
              nature should continue to apply may remain in effect.
            </p>
          </section>

          {/* 11 */}
          <section>
            <h2 className="text-2xl font-semibold text-white">
              11. Service Availability
            </h2>

            <p className="mt-4 leading-8">
              We work to keep Locked In available and functional, but we do not
              guarantee that the service will always be available, uninterrupted,
              secure, or error-free.
            </p>

            <p className="mt-4 leading-8">
              We may modify, suspend, or discontinue features of Locked In from
              time to time as the application develops.
            </p>
          </section>

          {/* 12 */}
          <section>
            <h2 className="text-2xl font-semibold text-white">
              12. Disclaimer
            </h2>

            <p className="mt-4 leading-8">
              Locked In is provided on an "as is" and "as available" basis to
              the extent permitted by applicable law.
            </p>

            <p className="mt-4 leading-8">
              We do not guarantee that Locked In will meet every user's
              requirements or that information available through the service
              will always be complete, accurate, or current.
            </p>
          </section>

          {/* 13 */}
          <section>
            <h2 className="text-2xl font-semibold text-white">
              13. Limitation of Liability
            </h2>

            <p className="mt-4 leading-8">
              To the maximum extent permitted by applicable law, Locked In and
              its operator will not be liable for indirect, incidental,
              consequential, special, or punitive damages arising from or
              related to your use of the service.
            </p>

            <p className="mt-4 leading-8">
              Nothing in these Terms is intended to exclude or limit liability
              where doing so would not be permitted under applicable law.
            </p>
          </section>

          {/* 14 */}
          <section>
            <h2 className="text-2xl font-semibold text-white">
              14. Changes to These Terms
            </h2>

            <p className="mt-4 leading-8">
              We may update these Terms from time to time as Locked In evolves,
              new features are introduced, or our practices change.
            </p>

            <p className="mt-4 leading-8">
              When we make changes, we will update the "Last updated" date at
              the top of this page. Your continued use of Locked In after
              changes become effective constitutes acceptance of the updated
              Terms to the extent permitted by applicable law.
            </p>
          </section>

          {/* 15 */}
          <section>
            <h2 className="text-2xl font-semibold text-white">
              15. Contact Us
            </h2>

            <p className="mt-4 leading-8">
              If you have questions about these Terms of Use, our Community
              Guidelines, or the operation of Locked In, you can contact us at{" "}
              <a
                href="mailto:help.lockedinapp@gmail.com"
                className="text-[var(--locked-in-blue)] hover:underline"
              >
                help.lockedinapp@gmail.com
              </a>
              .
            </p>

            <div className="mt-6">
              <Link
                href="/support"
                className="inline-flex rounded-full bg-[var(--locked-in-blue)] px-6 py-3 font-semibold text-black transition hover:bg-[var(--locked-in-blue-hover)]"
              >
                Visit Support
              </Link>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Locked In. All rights reserved.</p>

          <div className="flex gap-5">
            <Link
              href="/privacy"
              className="text-zinc-300 transition hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link href="/support" className="transition hover:text-white">
              Support
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}