import "@fontsource-variable/manrope"
import "@fontsource-variable/inter"
import "./styles.css"

export const metadata = {
  title: "Speak With Impact | Communication Masterclass with Roy",
  description: "A three-hour live communication masterclass with Roy. Practise speaking clearly in presentations, meetings, career conversations and interviews.",
  robots: { index: false, follow: false },
}

export default function RootLayout({ children }) {
  return <html lang="en-IN"><body>{children}</body></html>
}
