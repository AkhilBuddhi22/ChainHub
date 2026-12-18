import {Lato} from 'next/font/google';
import '../globals.css';

const lato = Lato({ subsets: ['latin'], weight: ['400', '700'] });

export const metadata = {
  title: 'Workspace | ChainHub',
  description: 'Manage your ChainHub page and analytics.',
}

export default function RootLayout({ children }) {
 return (
    <html lang="en" suppressHydrationWarning>
      <body className={lato.className}>{children}</body>
    </html>
  )
}
