import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Heart, Shield, Sparkles, Clock, MessageCircle, Users } from "lucide-react";
import { Suspense } from "react";
import { HomeCTA } from "@/components/home-cta";
import { HomeBottomCTA } from "@/components/home-bottom-cta";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col gradient-calm">
      {/* Ambient background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-300/20 dark:bg-purple-500/10 rounded-full blur-3xl animate-breathe" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-300/20 dark:bg-blue-500/10 rounded-full blur-3xl animate-breathe" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 right-1/3 w-96 h-96 bg-pink-300/15 dark:bg-pink-500/10 rounded-full blur-3xl animate-breathe" style={{ animationDelay: "4s" }} />
      </div>

      <Navbar />

      <main className="relative z-10 flex-1 pt-16">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center space-y-8 animate-fadeIn">
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 shadow-soft">
              <Heart className="w-4 h-4 text-pink-500" />
              <span className="text-sm text-muted-foreground">Your Safe Space for Emotional Well-Being</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight">
              <span className="block mb-2">Healing Hearts,</span>
              <span className="block bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                One Conversation at a Time
              </span>
            </h1>

            <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground leading-relaxed">
              Find comfort, support, and understanding through empathetic AI-powered conversations.
              You're not alone in your journey.
            </p>

            <HomeCTA />
          </div>
        </section>

        {/* Features Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Inner Bloom</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Professional-grade emotional support designed with your well-being in mind
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="glass shadow-soft rounded-2xl p-8 hover:scale-[1.02] transition-all animate-fadeIn">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-6">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Empathetic Conversations</h3>
              <p className="text-muted-foreground leading-relaxed">
                Engage in meaningful dialogues with an AI trained to listen with compassion and understanding
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass shadow-soft rounded-2xl p-8 hover:scale-[1.02] transition-all animate-fadeIn" style={{ animationDelay: "0.1s" }}>
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">100% Private & Secure</h3>
              <p className="text-muted-foreground leading-relaxed">
                Your conversations are confidential and protected with enterprise-grade security
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass shadow-soft rounded-2xl p-8 hover:scale-[1.02] transition-all animate-fadeIn" style={{ animationDelay: "0.2s" }}>
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-6">
                <Clock className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Available 24/7</h3>
              <p className="text-muted-foreground leading-relaxed">
                Support whenever you need it, day or night, without appointments or wait times
              </p>
            </div>

            {/* Feature 4 */}
            <div className="glass shadow-soft rounded-2xl p-8 hover:scale-[1.02] transition-all animate-fadeIn" style={{ animationDelay: "0.3s" }}>
              <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center mb-6">
                <Heart className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Judgment-Free Zone</h3>
              <p className="text-muted-foreground leading-relaxed">
                Express yourself freely in a safe space without fear of judgment or criticism
              </p>
            </div>

            {/* Feature 5 */}
            <div className="glass shadow-soft rounded-2xl p-8 hover:scale-[1.02] transition-all animate-fadeIn" style={{ animationDelay: "0.4s" }}>
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-xl flex items-center justify-center mb-6">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">AI-Powered Empathy</h3>
              <p className="text-muted-foreground leading-relaxed">
                Advanced AI technology designed specifically for emotional support and healing
              </p>
            </div>

            {/* Feature 6 */}
            <div className="glass shadow-soft rounded-2xl p-8 hover:scale-[1.02] transition-all animate-fadeIn" style={{ animationDelay: "0.5s" }}>
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Crisis Support Resources</h3>
              <p className="text-muted-foreground leading-relaxed">
                Immediate access to professional crisis helplines when you need them most
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <HomeBottomCTA />
        </section>
      </main>

      <Suspense fallback={<div className="h-20" />}>
        <Footer />
      </Suspense>
    </div>
  );
}
