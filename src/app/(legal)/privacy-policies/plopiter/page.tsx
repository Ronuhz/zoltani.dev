import { PolicySection } from '@/components/policy/policy-section'
import { PolicyParagraph } from '@/components/policy/policy-paragraph'
import { PolicyLink } from '@/components/policy/policy-link'
import { CONFIG } from '@/content'

export const metadata = { title: 'Plopiter — Privacy Policy' }

export default function PlopiterPrivacyPolicy() {
  return (
    <main lang="en" className="max-w-3xl mx-auto py-8 px-4 reveal-item is-visible">
      <h1 className="text-2xl font-bold uppercase mb-2">Privacy Policy</h1>
      <p className="opacity-70 mb-8">Last Updated: December 26, 2026</p>
      <section className="space-y-6">
        <PolicySection title="1. Introduction">
          <PolicyParagraph>
            This Privacy Policy explains how Zoltáni Hunor (the “Developer”), the developer of Plopiter (the “Application”), handles information when you use the Application. In short: there is no account, there are no ads, and your scores stay on your device unless you share them. The only service the Application uses besides Apple’s is RevenueCat, which handles purchases. Contact: <PolicyLink href={`mailto:${CONFIG.email}`}>{CONFIG.email}</PolicyLink>.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="2. Your Game">
          <PolicyParagraph>
            Your scores, stardust, unlocked worlds, streaks, missions and settings are stored on your device. They are not sent to the Developer or to RevenueCat. They may be included in your device backups. Deleting the Application removes them from your device.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="3. Sharing">
          <PolicyParagraph>
            You can share a score, a clip of your run, or a code that lets a friend play the same planets. This happens only when you choose to. A code contains the number that decides which planets appear and your score. It does not contain your name or anything about your device. What happens to something you share depends on the app or service you send it with.
          </PolicyParagraph>
          <PolicyParagraph>
            If you save a clip to Photos, iOS asks for your permission to add it. The Application cannot see the photos and videos in your library.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="4. Purchases and RevenueCat">
          <PolicyParagraph>
            Apple processes payments for in-app purchases and subscriptions. The Developer never receives your name, Apple Account, or payment details from it.
          </PolicyParagraph>
          <PolicyParagraph>
            The Application uses RevenueCat to show prices, confirm purchases, and restore them. It contacts RevenueCat when it opens, even if you never buy anything. RevenueCat receives:
          </PolicyParagraph>
          <ul className="list-disc list-inside opacity-80 space-y-2 ml-4">
            <li>a randomly generated user ID, and the identifier Apple gives your device for the Developer’s apps</li>
            <li>purchase history in the Application, including the product, price, date, trial, renewals, and any refund</li>
            <li>when the Application was last used</li>
            <li>technical details such as the device model, the iOS and Application versions, your language, and your App Store country</li>
            <li>your IP address, as with any internet request, from which a country can be estimated</li>
          </ul>
          <PolicyParagraph>
            This information is not used for advertising or to track you across other apps and websites. The Developer uses it to provide purchases, solve problems with them, and understand sales.
          </PolicyParagraph>
          <PolicyParagraph>
            RevenueCat processes this information on the Developer’s behalf and stores it in the United States. Its data processing agreement includes the European Commission’s Standard Contractual Clauses for transfers from the European Economic Area.
          </PolicyParagraph>
          <ul className="list-disc list-inside opacity-80 space-y-2 ml-4">
            <li><PolicyLink href="https://www.revenuecat.com/privacy/">RevenueCat Privacy Policy</PolicyLink></li>
            <li><PolicyLink href="https://www.apple.com/legal/privacy/">Apple Privacy Policy</PolicyLink></li>
          </ul>
        </PolicySection>
        <PolicySection title="5. Ratings">
          <PolicyParagraph>
            The Application may show Apple’s rating prompt. Apple handles your answer, and the Developer sees only what the App Store shows publicly.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="6. Legal Basis and Retention">
          <PolicyParagraph>
            Where the GDPR applies, purchase information is processed to provide what you bought, and the remaining technical information on the basis of a legitimate interest in keeping purchases working, preventing misuse, and understanding sales. It is kept for as long as it is needed to recognise and restore your purchases or to meet legal obligations.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="7. Data Sharing and Sale">
          <PolicyParagraph>
            The Developer does not sell or rent your information. The Developer shares it only with RevenueCat, as described above, or where the law requires it.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="8. Your Rights">
          <PolicyParagraph>
            Depending on where you live, you may have the right to access, correct, delete, or receive a copy of your information, to object to or restrict its use, and to complain to your data protection authority. To use these rights, write to <PolicyLink href={`mailto:${CONFIG.email}`}>{CONFIG.email}</PolicyLink>. Because the Developer does not know who you are, you may be asked for details of your purchase so that the right record can be found.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="9. Children">
          <PolicyParagraph>
            The Application is not directed at children, and the Developer does not knowingly collect personal information from them.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="10. Changes to This Policy">
          <PolicyParagraph>
            If the Application’s privacy practices change, this page will be updated together with the date at the top.
          </PolicyParagraph>
        </PolicySection>
      </section>
    </main>
  )
}
