import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";

export const metadata = {
  title: "Privacy Policy",
  description: "SootheIQ Privacy Policy and Data Protection Information",
};

export default function PrivacyPage() {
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
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                Privacy Policy
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Last updated: January 6, 2026
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="glass shadow-soft rounded-2xl p-8 md:p-10 space-y-8">
          {/* Introduction */}
          <section>
            <div className="space-y-3 text-muted-foreground">
              <p>
                At SootheIQ, we take your privacy seriously. <strong className="text-foreground">This Privacy Policy is a legally binding agreement that governs how we collect, use, store, process, and protect your personal information when you use our AI-powered emotional wellness platform.</strong>
              </p>
              <p className="font-semibold text-foreground">
                BY USING SOOTHEIQ, YOU CONSENT TO THE DATA PRACTICES DESCRIBED IN THIS PRIVACY POLICY.
              </p>
              <p>
                If you do not agree with this Privacy Policy, you must not access or use our platform. We reserve the right to update this Privacy Policy at any time. Your continued use after changes constitutes acceptance of the updated policy.
              </p>
              <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg border-l-4 border-amber-500">
                <p className="text-sm font-semibold text-foreground">
                  ⚠️ SENSITIVE DATA WARNING: This platform collects and processes sensitive mental health information. While we implement strong security measures, NO system is 100% secure. By using this platform, you acknowledge and accept the risks associated with storing sensitive personal and mental health data online.
                </p>
              </div>
            </div>
          </section>

          {/* Data Collection */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              1. Information We Collect
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <div>
                <h3 className="font-semibold text-foreground mb-2">Account Information</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Email address (required for account creation)</li>
                  <li>Display name (optional)</li>
                  <li>Password (encrypted and stored securely)</li>
                  <li>Profile preferences (theme, notification settings)</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-2">Usage Data</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Chat conversations with our AI companion</li>
                  <li>Mood tracking entries (mood level, notes, timestamps)</li>
                  <li>Journal entries (prompts, content, dates)</li>
                  <li>Exercise completion records</li>
                  <li>Session timestamps and durations</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-2">Technical Information</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>IP address and device information</li>
                  <li>Browser type and version</li>
                  <li>Operating system</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>
              </div>
            </div>
          </section>

          {/* How We Use Data */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              2. How We Use Your Information
            </h2>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>To provide and improve our AI companion services</li>
              <li>To personalize your experience and track your progress</li>
              <li>To send important account notifications (password resets, security alerts)</li>
              <li>To analyze usage patterns and improve our platform</li>
              <li>To ensure platform security and prevent abuse</li>
              <li>To comply with legal obligations</li>
            </ul>
          </section>

          {/* Data Storage */}
          <section className="border-2 border-blue-200 dark:border-blue-900/50 rounded-xl p-6 bg-blue-50/50 dark:bg-blue-900/10">
            <h2 className="text-2xl font-bold mb-4 text-blue-600 dark:text-blue-400">
              3. Data Storage, Security, and Limitations
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <div>
                <p className="font-bold text-foreground uppercase mb-2">Security Measures:</p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li><strong className="text-foreground">Encryption in Transit:</strong> All data transmitted between your device and our servers is encrypted using TLS/SSL protocols.</li>
                  <li><strong className="text-foreground">Password Security:</strong> Passwords are hashed using industry-standard bcrypt algorithms and are never stored in plain text.</li>
                  <li><strong className="text-foreground">Secure Infrastructure:</strong> Data is stored on secure servers provided by Supabase, which maintains SOC 2 Type II certification.</li>
                  <li><strong className="text-foreground">Access Controls:</strong> We implement strict role-based access controls. Only authorized personnel can access user data, and only when necessary for support, security, or legal compliance purposes.</li>
                  <li><strong className="text-foreground">Monitoring:</strong> We employ automated monitoring systems to detect and respond to potential security threats.</li>
                </ul>
              </div>

              <div className="border-t-2 border-blue-300 dark:border-blue-800 pt-3">
                <p className="font-bold text-foreground uppercase mb-2">⚠️ Security Limitations and Disclaimers:</p>
                <div className="bg-amber-100 dark:bg-amber-900/30 p-3 rounded border border-amber-300 dark:border-amber-700 space-y-2">
                  <p className="font-semibold text-foreground">
                    IMPORTANT: While we implement industry-standard security measures, NO online system is 100% secure.
                  </p>
                  <p>
                    <strong className="text-foreground">WE CANNOT AND DO NOT GUARANTEE:</strong>
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                    <li>That our security measures will prevent all unauthorized access, use, disclosure, or destruction of your data</li>
                    <li>That our platform or data storage systems are immune to hacking, viruses, malware, or other security breaches</li>
                    <li>That third-party service providers will maintain absolute security</li>
                    <li>Protection against all forms of cyberattacks, including zero-day exploits</li>
                    <li>That data transmission over the internet is completely secure</li>
                  </ul>
                  <p className="font-semibold text-foreground mt-2">
                    By using this platform, you acknowledge and accept these security risks. You agree that we shall have NO LIABILITY for any unauthorized access to or disclosure of your data, except to the extent required by applicable law.
                  </p>
                </div>
              </div>

              <div>
                <p className="font-semibold text-foreground mb-2">Data Retention:</p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li><strong className="text-foreground">Active Accounts:</strong> We retain your data for as long as your account remains active.</li>
                  <li><strong className="text-foreground">Deleted Accounts:</strong> Upon account deletion, we will delete or anonymize your personal data within 90 days, except where we are required by law to retain certain information.</li>
                  <li><strong className="text-foreground">Backups:</strong> Deleted data may persist in backup systems for up to 90 days before permanent deletion.</li>
                  <li><strong className="text-foreground">Legal Holds:</strong> We may retain data longer if required by law, legal process, or to protect our legal rights.</li>
                </ul>
              </div>

              <div>
                <p className="font-semibold text-foreground mb-2">Data Location:</p>
                <p>
                  Your data may be stored and processed in servers located in various countries, including but not limited to the United States and other jurisdictions where our service providers operate. By using our platform, you consent to the transfer of your data to countries that may have different data protection laws than your country of residence.
                </p>
              </div>
            </div>
          </section>

          {/* Third-Party Services */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              4. Third-Party Services
            </h2>
            <div className="space-y-3 text-muted-foreground">
              <p>We use the following third-party services:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>
                  <strong className="text-foreground">Supabase:</strong> Database hosting and authentication services
                </li>
                <li>
                  <strong className="text-foreground">Groq AI:</strong> AI inference for our companion chatbot (conversations are processed but not stored by Groq)
                </li>
                <li>
                  <strong className="text-foreground">Vercel:</strong> Application hosting and deployment
                </li>
              </ul>
              <p className="mt-3">
                These services may collect and process data according to their own privacy policies. We carefully vet all third-party providers to ensure they meet our security and privacy standards.
              </p>
            </div>
          </section>

          {/* Cookies */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              5. Cookies and Tracking
            </h2>
            <div className="space-y-3 text-muted-foreground">
              <p>We use cookies and similar technologies to:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Maintain your login session</li>
                <li>Remember your preferences (theme, settings)</li>
                <li>Analyze platform usage and performance</li>
              </ul>
              <p className="mt-3">
                You can control cookie settings through your browser, but disabling cookies may affect platform functionality.
              </p>
            </div>
          </section>

          {/* Your Rights (GDPR) */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              6. Your Privacy Rights
            </h2>
            <div className="space-y-3 text-muted-foreground">
              <p>Under GDPR and other privacy laws, you have the right to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>
                  <strong className="text-foreground">Access:</strong> Request a copy of all personal data we hold about you
                </li>
                <li>
                  <strong className="text-foreground">Rectification:</strong> Correct inaccurate or incomplete data
                </li>
                <li>
                  <strong className="text-foreground">Erasure:</strong> Request deletion of your account and all associated data
                </li>
                <li>
                  <strong className="text-foreground">Data Portability:</strong> Export your data in a machine-readable format (JSON)
                </li>
                <li>
                  <strong className="text-foreground">Withdraw Consent:</strong> Opt out of optional data collection at any time
                </li>
                <li>
                  <strong className="text-foreground">Object:</strong> Object to certain types of data processing
                </li>
              </ul>
              <p className="mt-4">
                To exercise these rights, visit your{" "}
                <Link href="/protected/settings" className="text-purple-600 dark:text-purple-400 hover:underline font-medium">
                  Account Settings
                </Link>{" "}
                or contact us at privacy@sootheiq.com.
              </p>
            </div>
          </section>

          {/* Data Sharing */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              7. Data Sharing, Disclosure, and Third-Party Liability
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <div>
                <p className="font-bold text-foreground mb-2">
                  WE DO NOT SELL YOUR DATA.
                </p>
                <p>
                  We will never sell, rent, or trade your personal information or mental health data to third parties for marketing, advertising, or any other commercial purposes.
                </p>
              </div>

              <div>
                <p className="font-semibold text-foreground mb-2">When We May Share Data:</p>
                <p>We may share your data only in the following limited circumstances:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong className="text-foreground">With Your Consent:</strong> When you explicitly authorize us to share specific information.</li>
                  <li><strong className="text-foreground">Service Providers:</strong> With third-party service providers (Supabase, Groq AI, Vercel) who assist in operating our platform. These providers are contractually obligated to protect your data and use it only for the purposes we specify.</li>
                  <li><strong className="text-foreground">Legal Compliance:</strong> When required by law, legal process, court orders, subpoenas, or government requests. We will attempt to notify you when legally permitted to do so.</li>
                  <li><strong className="text-foreground">Safety and Protection:</strong> To protect the safety, rights, or property of SootheIQ, our users, or the public, including responding to emergencies involving danger of death or serious physical injury.</li>
                  <li><strong className="text-foreground">Business Transfers:</strong> In connection with a merger, acquisition, bankruptcy, dissolution, reorganization, or similar transaction where your data may be transferred to a successor entity.</li>
                  <li><strong className="text-foreground">Anonymized Data:</strong> We may share aggregated, anonymized, or de-identified data that cannot reasonably be used to identify you.</li>
                </ul>
              </div>

              <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-200 dark:border-red-800">
                <p className="font-bold text-foreground mb-2">⚠️ THIRD-PARTY LIABILITY DISCLAIMER:</p>
                <p className="text-sm">
                  <strong className="text-foreground">IMPORTANT:</strong> We are NOT responsible for the privacy practices, security measures, or actions of third-party service providers (Supabase, Groq AI, Vercel, etc.). While we carefully select our partners, we CANNOT and DO NOT guarantee that they will protect your data or comply with their own privacy policies. Each third party has its own privacy policy and terms of service, which you should review.
                </p>
                <p className="text-sm mt-2 font-semibold text-foreground">
                  By using our platform, you acknowledge and agree that we have NO LIABILITY for any data breaches, unauthorized access, misuse, or other security incidents that occur at third-party service providers.
                </p>
              </div>
            </div>
          </section>

          {/* Children's Privacy */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              8. Children's Privacy
            </h2>
            <p className="text-muted-foreground">
              SootheIQ is not intended for users under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware that a child under 13 has provided us with personal information, we will take steps to delete such information.
            </p>
          </section>

          {/* Changes to Policy */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              9. Changes to This Privacy Policy
            </h2>
            <div className="space-y-3 text-muted-foreground">
              <p>
                We reserve the right to update, modify, or replace this Privacy Policy at any time, at our sole discretion. Material changes will be communicated through:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Email notification to your registered email address</li>
                <li>Prominent notice on the platform</li>
                <li>Updating the "Last updated" date at the top of this policy</li>
              </ul>
              <p className="mt-3 font-semibold text-foreground">
                Your continued use of the platform after any changes constitutes acceptance of the updated Privacy Policy. If you do not agree to the changes, you must discontinue use of the platform and delete your account.
              </p>
              <p>
                It is your responsibility to review this Privacy Policy periodically for changes.
              </p>
            </div>
          </section>

          {/* Limitation of Liability */}
          <section className="border-2 border-orange-200 dark:border-orange-900/50 rounded-xl p-6 bg-orange-50/50 dark:bg-orange-900/10">
            <h2 className="text-2xl font-bold mb-4 text-orange-600 dark:text-orange-400">
              10. Limitation of Liability for Privacy Matters
            </h2>
            <div className="space-y-3 text-muted-foreground">
              <p className="font-bold text-foreground uppercase">
                TO THE MAXIMUM EXTENT PERMITTED BY LAW:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>We shall have NO LIABILITY for any unauthorized access to, disclosure of, loss of, or theft of your personal information or mental health data, except to the extent such liability cannot be excluded under applicable law.</li>
                <li>We shall have NO LIABILITY for any consequences arising from data breaches at third-party service providers.</li>
                <li>We shall have NO LIABILITY for any damages (direct, indirect, incidental, consequential, or punitive) arising from privacy violations, data breaches, or misuse of your information.</li>
                <li>Our maximum aggregate liability for all privacy-related claims shall not exceed USD $100, regardless of the nature or severity of the breach.</li>
              </ul>
              <p className="mt-3 text-sm italic">
                Some jurisdictions do not allow limitations on liability for certain types of damages. If you are in such a jurisdiction, this limitation may not fully apply to you, and our liability will be limited to the greatest extent permitted by your local law.
              </p>
            </div>
          </section>

          {/* Governing Law */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              11. Governing Law and Jurisdiction
            </h2>
            <div className="space-y-3 text-muted-foreground">
              <p>
                This Privacy Policy shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions.
              </p>
              <p>
                However, if you are a resident of a jurisdiction outside India, the mandatory data protection and privacy laws of your jurisdiction may also apply to the extent they provide you with greater protections than Indian law.
              </p>
              <p>
                Any disputes arising from this Privacy Policy or our data practices shall be subject to the dispute resolution provisions set forth in our <Link href="/terms" className="text-purple-600 dark:text-purple-400 hover:underline font-medium">Terms of Service</Link>.
              </p>
            </div>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              12. Contact Us and Data Protection Officer
            </h2>
            <div className="text-muted-foreground space-y-2">
              <p>If you have questions about this Privacy Policy or our data practices, please contact us:</p>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                <p><strong className="text-foreground">Email:</strong> privacy@sootheiq.com</p>
                <p><strong className="text-foreground">Website:</strong> <Link href="/" className="text-purple-600 dark:text-purple-400 hover:underline">www.sootheiq.com</Link></p>
              </div>
            </div>
          </section>

          {/* Important Notice */}
          <section className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
              <p className="text-sm text-amber-800 dark:text-amber-300">
                <strong>Important:</strong> Your mental health data is highly sensitive. While we implement strong security measures, no system is 100% secure. For crisis situations, please contact emergency services (911) or the 988 Suicide & Crisis Lifeline immediately.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
