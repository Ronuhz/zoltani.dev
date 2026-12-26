import { PolicySection } from '@/components/policy/policy-section'
import { PolicyParagraph } from '@/components/policy/policy-paragraph'
import { PolicyLink } from '@/components/policy/policy-link'
import { CONFIG } from '@/content'

export const metadata = { title: 'Slamshut — Support' }

export default function SlamshutSupport() {
  return (
    <main lang="en" className="max-w-3xl mx-auto py-8 px-4 reveal-item is-visible">
      <h1 className="text-2xl font-bold uppercase mb-2">Slamshut Support</h1>
      <p className="opacity-70 mb-8">Questions or problems? Write to <PolicyLink href={`mailto:${CONFIG.email}`}>{CONFIG.email}</PolicyLink>.</p>
      <section className="space-y-6">
        <PolicySection title="An app isn’t being blocked">
          <PolicyParagraph>
            Open Slamshut, tap the phone button, and check that the app is in a block. Then check that the block is inside the safe when you lock it. In the iPhone’s Settings, under Screen Time, Slamshut must be allowed.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="I need an app before the time is up">
          <PolicyParagraph>
            Turn the crank on the door clockwise for 60 seconds. You lose the find in the safe, and that is all it costs.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="Why did I get no find?">
          <PolicyParagraph>
            A lock has to be at least 5 minutes long, with something in the safe, and last to the end.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="I missed a day">
          <PolicyParagraph>
            A spare day covers it if you have one. Every seventh day in a row earns a spare, and you can hold two.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="I bought Pro but it isn’t there">
          <PolicyParagraph>
            Open the Pro page in Slamshut and tap “Restore an earlier purchase”, signed in with the Apple Account you bought it with.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="How do I get a refund?">
          <PolicyParagraph>
            Apple handles payments and refunds, at <PolicyLink href="https://reportaproblem.apple.com">reportaproblem.apple.com</PolicyLink>.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="Privacy">
          <PolicyParagraph>
            The apps you block and the times you block them stay on your iPhone. The details are in the <PolicyLink href="/privacy-policies/slamshut">privacy policy</PolicyLink>.
          </PolicyParagraph>
        </PolicySection>
      </section>
    </main>
  )
}
