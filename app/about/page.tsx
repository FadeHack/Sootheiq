import Link from "next/link";
import { ArrowLeft, Heart, Sparkles, Shield, Brain, BookOpen, Activity } from "lucide-react";

export const metadata = {
  title: "About SootheIQ",
  description: "Learn about SootheIQ's mission to make emotional wellness accessible to everyone",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen gradient-calm">
      {/* Ambient background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-300/20 dark:bg-purple-500/10 rounded-full blur-3xl animate-breathe" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-300/20 dark:bg-blue-500/10 rounded-full blur-3xl animate-breathe"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl shadow-lg">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                About SootheIQ
              </h1>
              <p className="text-lg text-muted-foreground mt-1">
                Your AI-powered companion for emotional wellness
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {/* Mission Statement */}
          <div className="glass shadow-soft rounded-2xl p-8 md:p-10">
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              Our Mission
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              SootheIQ exists to make emotional wellness support accessible to everyone. We believe that mental health tools shouldn't be a luxury—they should be available whenever you need them, wherever you are.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mt-4">
              Our AI-powered platform combines evidence-based techniques with compassionate conversation to help you navigate life's challenges, track your emotional patterns, and build healthier coping strategies.
            </p>
          </div>

          {/* What We Are */}
          <div className="glass shadow-soft rounded-2xl p-8 md:p-10">
            <h2 className="text-2xl font-bold mb-6 text-purple-600 dark:text-purple-400">
              What is SootheIQ?
            </h2>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                    <Brain className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">AI Companion</h3>
                  <p className="text-muted-foreground">
                    A conversational AI trained to provide empathetic, non-judgmental support. Available 24/7 when you need someone to talk to.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="p-2 bg-pink-100 dark:bg-pink-900/30 rounded-lg">
                    <Activity className="w-6 h-6 text-pink-600 dark:text-pink-400" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Mood Tracking</h3>
                  <p className="text-muted-foreground">
                    Track your emotional patterns over time with visual insights, trends, and analytics to help you understand yourself better.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Guided Journaling</h3>
                  <p className="text-muted-foreground">
                    Thoughtful prompts designed to help you process emotions, practice gratitude, and gain clarity through reflection.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                    <Sparkles className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Wellness Exercises</h3>
                  <p className="text-muted-foreground">
                    Evidence-based breathing techniques, grounding exercises, and progressive muscle relaxation to manage stress and anxiety.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* What We're NOT */}
          <div className="glass shadow-soft rounded-2xl p-8 md:p-10 border-2 border-amber-200 dark:border-amber-900/50 bg-amber-50/50 dark:bg-amber-900/10">
            <h2 className="text-2xl font-bold mb-4 text-amber-700 dark:text-amber-400">
              Important: What We're NOT
            </h2>
            <div className="space-y-3 text-muted-foreground">
              <p className="font-semibold text-foreground">
                ⚠️ SootheIQ is NOT a replacement for professional mental health care.
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>We are not licensed therapists, psychologists, or medical professionals</li>
                <li>We do not diagnose mental health conditions</li>
                <li>We do not provide medical treatment or prescribe medications</li>
                <li>We are not equipped to handle crisis situations</li>
              </ul>
              <p className="mt-4 font-medium text-foreground">
                If you're experiencing a mental health crisis, please contact 911 or the 988 Suicide & Crisis Lifeline immediately.
              </p>
              <p className="mt-2">
                SootheIQ is designed to <strong>complement</strong>, not replace, professional care. We encourage all users to work with licensed mental health professionals for comprehensive support.
              </p>
            </div>
          </div>

          {/* Our Approach */}
          <div className="glass shadow-soft rounded-2xl p-8 md:p-10">
            <h2 className="text-2xl font-bold mb-6 text-purple-600 dark:text-purple-400">
              Our Approach
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2">Evidence-Based</h3>
                <p className="text-muted-foreground">
                  Our exercises and techniques are grounded in proven therapeutic approaches including Cognitive Behavioral Therapy (CBT), mindfulness, and positive psychology.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Privacy-First</h3>
                <p className="text-muted-foreground">
                  Your mental health data is deeply personal. We use end-to-end encryption, never sell your data, and give you full control to export or delete everything.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Non-Judgmental</h3>
                <p className="text-muted-foreground">
                  Our AI companion is designed to listen without judgment, providing a safe space to explore your thoughts and feelings at your own pace.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">User-Centered</h3>
                <p className="text-muted-foreground">
                  You're in control. Choose which features to use, customize your experience, and engage with the platform on your own terms.
                </p>
              </div>
            </div>
          </div>

          {/* Safety & Crisis Resources */}
          <div className="glass shadow-soft rounded-2xl p-8 md:p-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                <Shield className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
              <h2 className="text-2xl font-bold text-red-600 dark:text-red-400">
                Safety First
              </h2>
            </div>
            <div className="space-y-3 text-muted-foreground">
              <p>
                We've built safety features into every part of SootheIQ:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Crisis keyword detection with immediate resource display</li>
                <li>Session time and message limits with gentle reminders</li>
                <li>Clear disclaimers about our limitations</li>
                <li>Direct links to professional crisis resources</li>
              </ul>
              <div className="mt-6 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                <p className="font-semibold text-foreground mb-3">Crisis Resources (Available 24/7):</p>
                <div className="space-y-2 text-sm">
                  <p><strong className="text-foreground">988 Suicide & Crisis Lifeline:</strong> Call or text 988</p>
                  <p><strong className="text-foreground">Crisis Text Line:</strong> Text HOME to 741741</p>
                  <p><strong className="text-foreground">Emergency Services:</strong> Call 911</p>
                  <p><strong className="text-foreground">International:</strong> <a href="https://findahelpline.com" target="_blank" rel="noopener noreferrer" className="text-red-600 dark:text-red-400 hover:underline">findahelpline.com</a></p>
                </div>
              </div>
            </div>
          </div>

          {/* Technology */}
          <div className="glass shadow-soft rounded-2xl p-8 md:p-10">
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              The Technology Behind SootheIQ
            </h2>
            <div className="space-y-3 text-muted-foreground">
              <p>
                SootheIQ is powered by advanced AI language models fine-tuned for empathetic conversation and emotional support. Our platform uses:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li><strong className="text-foreground">Groq AI:</strong> Ultra-fast AI inference for responsive conversations</li>
                <li><strong className="text-foreground">Supabase:</strong> Secure, encrypted database for your personal data</li>
                <li><strong className="text-foreground">Next.js:</strong> Modern web framework for a fast, seamless experience</li>
                <li><strong className="text-foreground">Recharts:</strong> Beautiful data visualizations for mood tracking insights</li>
              </ul>
              <p className="mt-4">
                All data is encrypted in transit and at rest. We follow industry best practices for security and privacy.
              </p>
            </div>
          </div>

          {/* Who We Serve */}
          <div className="glass shadow-soft rounded-2xl p-8 md:p-10">
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              Who We Serve
            </h2>
            <div className="space-y-3 text-muted-foreground">
              <p>SootheIQ is designed for anyone looking to:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Better understand their emotional patterns</li>
                <li>Develop healthier coping mechanisms for stress and anxiety</li>
                <li>Practice self-reflection through guided journaling</li>
                <li>Track their mental wellness journey over time</li>
                <li>Have a supportive space to process their thoughts and feelings</li>
                <li>Complement their existing therapy or counseling</li>
              </ul>
              <p className="mt-4 font-medium text-foreground">
                Whether you're managing everyday stress or working alongside a therapist, SootheIQ is here to support your emotional wellness journey.
              </p>
            </div>
          </div>

          {/* Our Commitment */}
          <div className="glass shadow-soft rounded-2xl p-8 md:p-10">
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              Our Commitment to You
            </h2>
            <div className="space-y-3 text-muted-foreground">
              <p>We promise to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong className="text-foreground">Keep your data private:</strong> We will never sell your personal information</li>
                <li><strong className="text-foreground">Be transparent:</strong> Clear about what we can and cannot do</li>
                <li><strong className="text-foreground">Continuously improve:</strong> Regular updates based on research and user feedback</li>
                <li><strong className="text-foreground">Stay accessible:</strong> Core features remain free and available to everyone</li>
                <li><strong className="text-foreground">Prioritize safety:</strong> Your wellbeing comes before growth or profit</li>
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div className="glass shadow-soft rounded-2xl p-8 md:p-10">
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              Get in Touch
            </h2>
            <div className="text-muted-foreground space-y-3">
              <p>We'd love to hear from you. Whether you have questions, feedback, or just want to say hello:</p>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800 space-y-2">
                <p><strong className="text-foreground">General Inquiries:</strong> hello@sootheiq.com</p>
                <p><strong className="text-foreground">Support:</strong> support@sootheiq.com</p>
                <p><strong className="text-foreground">Privacy Questions:</strong> privacy@sootheiq.com</p>
                <p><strong className="text-foreground">Legal:</strong> legal@sootheiq.com</p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="glass shadow-soft rounded-2xl p-8 md:p-10 bg-gradient-to-br from-purple-500/10 to-pink-500/10">
            <div className="text-center">
              <Heart className="w-12 h-12 text-purple-600 dark:text-purple-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-3">Ready to Start Your Journey?</h2>
              <p className="text-muted-foreground mb-6">
                Join thousands of users taking control of their emotional wellness.
              </p>
              <div className="flex gap-3 justify-center">
                <Link
                  href="/auth/sign-up"
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full font-medium transition-all hover:scale-105 shadow-lg"
                >
                  Get Started Free
                </Link>
                <Link
                  href="/"
                  className="px-6 py-3 glass border border-purple-200 dark:border-purple-800 hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-full font-medium transition-all"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
