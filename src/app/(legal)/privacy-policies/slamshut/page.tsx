import { PolicySection } from '@/components/policy/policy-section'
import { PolicyParagraph } from '@/components/policy/policy-paragraph'
import { PolicyLink } from '@/components/policy/policy-link'
import { CONFIG } from '@/content'

export const metadata = { title: 'Slamshut — Privacy Policy' }

export default function SlamshutPrivacyPolicy() {
  return (
    <main lang="en" className="max-w-3xl mx-auto py-8 px-4 reveal-item is-visible">
      <h1 className="text-2xl font-bold uppercase mb-2">Privacy Policy</h1>
      <p className="opacity-70 mb-8">Last Updated: December 26, 2026</p>
      <section className="space-y-6">
        <PolicySection title="1. Introduction">
          <PolicyParagraph>
            This Privacy Policy explains how Zoltáni Hunor (the “Developer”), the developer of Slamshut (the “Application”), handles information when you use the Application. In short: the apps you block and the times you block them stay on your iPhone. There is no account, there are no ads, and there is no tracking. The only service the Application uses besides Apple’s is RevenueCat, which handles the one-time purchase. Contact: <PolicyLink href={`mailto:${CONFIG.email}`}>{CONFIG.email}</PolicyLink>.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="2. Screen Time and the Apps You Choose">
          <PolicyParagraph>
            With your permission, the Application uses Apple’s Screen Time to block the apps, categories, and websites you choose. Apple gives the Application private tokens that stand for your choices. The Application cannot see what you do in those apps or on those websites.
          </PolicyParagraph>
          <PolicyParagraph>
            The name of a blocked app is used only on the screen that covers it while it is blocked. It is not stored or sent anywhere. You can withdraw the permission at any time in the iPhone’s Settings, under Screen Time.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="3. Notifications and Live Activities">
          <PolicyParagraph>
            If you allow notifications, the Application uses them to tell you that the time is up. They are created on your iPhone, and so are the countdown on the Lock Screen and the widgets.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="4. Local Storage and Deletion">
          <PolicyParagraph>
            Your choices, plans, locks, streak, finds, and settings are stored on your device. They may be included in your device backups. Deleting the Application removes the data it stored, except that a few settings may stay in the iPhone’s keychain until it is erased.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="5. Purchases and RevenueCat">
          <PolicyParagraph>
            Apple processes the payment for the one-time purchase. The Developer never receives your name, Apple Account, or payment details from it.
          </PolicyParagraph>
          <PolicyParagraph>
            The Application uses RevenueCat to show the price, confirm a purchase, and restore it. It contacts RevenueCat when it opens, even if you never buy anything. RevenueCat receives:
          </PolicyParagraph>
          <ul className="list-disc list-inside opacity-80 space-y-2 ml-4">
            <li>a randomly generated user ID, and the identifier Apple gives your iPhone for the Developer’s apps</li>
            <li>purchase history in the Application, including the product, price, date, and any refund</li>
            <li>when the Application was last used</li>
            <li>technical details such as the iPhone model, the iOS and Application versions, your language, and your App Store country</li>
            <li>your IP address, as with any internet request, from which a country can be estimated</li>
          </ul>
          <PolicyParagraph>
            None of this says which apps you block or when, and it is not used for advertising or to track you across other apps and websites. The Developer uses it to provide the purchase, solve problems with it, and see how many copies are sold.
          </PolicyParagraph>
          <PolicyParagraph>
            RevenueCat processes this information on the Developer’s behalf and stores it in the United States. Its data processing agreement includes the European Commission’s Standard Contractual Clauses for transfers from the European Economic Area.
          </PolicyParagraph>
          <ul className="list-disc list-inside opacity-80 space-y-2 ml-4">
            <li><PolicyLink href="https://www.revenuecat.com/privacy/">RevenueCat Privacy Policy</PolicyLink></li>
            <li><PolicyLink href="https://www.apple.com/legal/privacy/">Apple Privacy Policy</PolicyLink></li>
          </ul>
        </PolicySection>
        <PolicySection title="6. Legal Basis and Retention">
          <PolicyParagraph>
            Where the GDPR applies, purchase information is processed to provide what you bought, and the remaining technical information on the basis of a legitimate interest in keeping the purchase working, preventing misuse, and understanding sales. It is kept for as long as it is needed to recognise and restore your purchase or to meet legal obligations.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="7. When You Write to the Developer">
          <PolicyParagraph>
            If you send an email, the Developer receives your address and what you write, and uses them only to answer you.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="8. Data Sharing and Sale">
          <PolicyParagraph>
            The Developer does not sell or rent your information. The Developer shares it only with RevenueCat, as described above, or where the law requires it.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="9. Your Rights">
          <PolicyParagraph>
            Depending on where you live, you may have the right to access, correct, delete, or receive a copy of your information, to object to or restrict its use, and to complain to your data protection authority. To use these rights, write to <PolicyLink href={`mailto:${CONFIG.email}`}>{CONFIG.email}</PolicyLink>. Because the Developer does not know who you are, you may be asked for details of your purchase so that the right record can be found.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="10. Children">
          <PolicyParagraph>
            The Application is not directed at children, and the Developer does not knowingly collect personal information from them.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="11. Changes to This Policy">
          <PolicyParagraph>
            If the Application’s privacy practices change, this page will be updated together with the date at the top.
          </PolicyParagraph>
        </PolicySection>
      </section>
    </main>
  )
}
