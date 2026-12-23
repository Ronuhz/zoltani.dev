import type { Metadata } from 'next'
import LegalFooter from '@/components/legal-footer'
import styles from './legal.module.css'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: null,
  alternates: { canonical: './' },
  openGraph: null,
  twitter: null
}

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.document}>
      {children}
      <LegalFooter />
    </div>
  )
}
