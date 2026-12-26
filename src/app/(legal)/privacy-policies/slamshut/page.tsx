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
            This Privacy Policy explains how Zoltáni Hunor (the “Developer”), the developer of Slamshut (the “Application”), handles information when you use the Application. In short: the Developer does not collect any data from the Application. There is no account, there are no ads, and there is no tracking or analytics. The apps you block and the times you block them stay on your iPhone. Contact: <PolicyLink href={`mailto:${CONFIG.email}`}>{CONFIG.email}</PolicyLink>.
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
        <PolicySection title="5. Purchases">
          <PolicyParagraph>
            Apple processes the payment for the one-time purchase, and the Application asks Apple whether you own it. The Developer never receives your name, Apple Account, or payment details from it. Apple gives the Developer sales reports that do not say who bought something.
          </PolicyParagraph>
          <PolicyParagraph>
            Apple’s handling of your information is described in the <PolicyLink href="https://www.apple.com/legal/privacy/">Apple Privacy Policy</PolicyLink>.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="6. When You Write to the Developer">
          <PolicyParagraph>
            If you send an email, the Developer receives your address and what you write, and uses them only to answer you.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="7. Data Sharing and Sale">
          <PolicyParagraph>
            The Developer does not sell, rent, or share your information, unless the law requires it.
          </PolicyParagraph>
        </PolicySection>
        <PolicySection title="8. Your Rights">
          <PolicyParagraph>
            Depending on where you live, you may have the right to access, correct, delete, or receive a copy of your information, to object to or restrict its use, and to complain to your data protection authority. The information in the Application is only on your device, where you control it. For anything you sent by email, write to <PolicyLink href={`mailto:${CONFIG.email}`}>{CONFIG.email}</PolicyLink>.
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
