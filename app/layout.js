import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Toaster } from 'react-hot-toast'
import { ThemeProvider } from 'next-themes'

export const metadata = {
  title: 'StudyNest - Library Seat Booking',
  description: 'Book library seats online with real-time availability',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-linear-to-br from-blue-50 to-gray-100">
        <ThemeProvider attribute="class" defaultTheme="light">
          <Header />
          <main className="container mx-auto px-3 sm:px-4 py-6 sm:py-8">
            {children}
          </main>
          <Footer />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                style: {
                  background: '#10b981',
                },
              },
              error: {
                duration: 4000,
                style: {
                  background: '#ef4444',
                },
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  )
}