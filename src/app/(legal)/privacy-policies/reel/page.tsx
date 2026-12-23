import { PolicySection } from '@/components/policy/policy-section'
import { PolicyParagraph } from '@/components/policy/policy-paragraph'
import { PolicyLink } from '@/components/policy/policy-link'
import { CONFIG } from '@/content'

export const metadata = { title: 'Reel — Privacy Policy' }

export default function ReelPrivacyPolicy() {
  return (
    <main lang="en" className="max-w-3xl mx-auto py-8 px-4 reveal-item is-visible">
      <h1 className="text-2xl font-bold uppercase mb-2">Privacy Policy</h1>
      <p className="opacity-70 mb-8">Last Updated: December 23, 2026</p>
      <section className="space-y-6">
        <PolicySection title="1. Introduction">
          <PolicyParagraph>
            This Privacy Policy explains how Zoltáni Hunor (the “Developer”), the developer of Reel (the “Application”), handles information when you use the Application. In short: your photos are never sent to the Developer or to RevenueCat, there is no account, and there are no ads. The only service the Application uses besides Apple’s is RevenueCat, which handles the one-time purchase. Contact: <PolicyLink href={`mailto:${CONFIG.email}`}>{CONFIG.email}</PolicyLink>.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="2. Your Photos">
          <PolicyParagraph>
            With your permission, the Application reads your photo library to choose photos and make a film and a ticket for each year. It looks at the photos themselves and at details such as the date, the file name, the camera information, and whether a photo has a location. All of this happens on your iPhone. You can give access to selected photos only, and change or withdraw access at any time in the iPhone’s Settings.
          </PolicyParagraph>
          <PolicyParagraph>
            If you use iCloud Photos and an original is not on your iPhone, the Application asks iOS to download it from your own iCloud. Apple provides that service. The Application does not change or delete anything in your photo library.
          </PolicyParagraph>
          <PolicyParagraph>
            A film or a ticket leaves the Application only when you share or save it yourself. What happens to it then depends on the app or service you choose.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="3. Motion and Notifications">
          <PolicyParagraph>
            The Application uses the iPhone’s motion sensors to move the light across a ticket and in some of the games. These readings are used in the moment and are not stored or sent anywhere. If you allow notifications, the Application uses them to tell you that a film is ready. They are created on your iPhone.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="4. Local Storage and Deletion">
          <PolicyParagraph>
            Films, tickets, scan results, and preferences are stored on your iPhone only. Films and tickets are left out of device backups, although a backup may contain small preferences. Deleting the Application removes the data it stored on your iPhone.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="5. Purchases and RevenueCat">
          <PolicyParagraph>
            Apple processes the payment for the one-time purchase. The Developer never receives your name, Apple Account, or payment details from it.
          </PolicyParagraph>
          <PolicyParagraph>
            The Application uses RevenueCat to show the purchase screen, confirm a purchase, and restore it. It contacts RevenueCat when it opens, even if you never buy anything. RevenueCat receives:
          </PolicyParagraph>
          <ul className="list-disc list-inside opacity-80 space-y-2 ml-4">
            <li>a randomly generated user ID, and the identifier Apple gives your iPhone for the Developer’s apps</li>
            <li>purchase history in the Application, including the product, price, date, and any refund</li>
            <li>when the Application was last used, and when the purchase screen was opened or closed</li>
            <li>technical details such as the iPhone model, the iOS and Application versions, your language, and your App Store country</li>
            <li>your IP address, as with any internet request, from which a country can be estimated</li>
          </ul>
          <PolicyParagraph>
            None of this contains your photos or anything made from them, and it is not used for advertising or to track you across other apps and websites. The Developer uses it to provide the purchase, solve problems with it, and see how many copies are sold.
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
        <PolicySection title="7. Data Sharing and Sale">
          <PolicyParagraph>
            The Developer does not sell or rent your information. It is shared only with RevenueCat, as described above, or where the law requires it.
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
