import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

export const metadata = {
  title: "Terms of Service",
  description: "SootheIQ Terms of Service and User Agreement",
};

export default function TermsPage() {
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
              <FileText className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                Terms of Service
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
                Welcome to SootheIQ. <strong className="text-foreground">BY ACCESSING OR USING THIS PLATFORM, YOU AGREE TO BE LEGALLY BOUND BY THESE TERMS OF SERVICE.</strong> Please read them carefully before using our services.
              </p>
              <p className="font-semibold text-foreground">
                IF YOU DO NOT AGREE TO ALL OF THESE TERMS, YOU MUST NOT ACCESS OR USE THIS PLATFORM.
              </p>
              <p>
                By clicking "Sign Up," "I Accept," or by accessing any part of the platform, you acknowledge that you have read, understood, and agree to be bound by these Terms and our Privacy Policy, and that you consent to the collection, use, and disclosure of your information as described in our Privacy Policy.
              </p>
              <p>
                <strong className="text-foreground">YOU ACKNOWLEDGE THAT YOU ARE USING THIS PLATFORM AT YOUR OWN RISK.</strong> We reserve the right to modify these Terms at any time. Continued use of the platform after changes constitutes acceptance of the modified Terms.
              </p>
            </div>
          </section>

          {/* Mental Health Disclaimer - CRITICAL */}
          <section className="border-2 border-red-200 dark:border-red-900/50 rounded-xl p-6 bg-red-50 dark:bg-red-900/20">
            <h2 className="text-2xl font-bold mb-4 text-red-600 dark:text-red-400">
              ⚠️ CRITICAL MENTAL HEALTH DISCLAIMER - READ CAREFULLY
            </h2>
            <div className="space-y-3 text-muted-foreground">
              <p className="font-bold text-foreground text-lg uppercase">
                SOOTHEIQ IS NOT MEDICAL CARE, THERAPY, OR A SUBSTITUTE FOR PROFESSIONAL MENTAL HEALTH TREATMENT.
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>
                  <strong className="text-foreground">NO MEDICAL RELATIONSHIP:</strong> Our AI companion is a general wellness tool ONLY. It is NOT a licensed therapist, psychologist, psychiatrist, counselor, social worker, or any other type of medical or mental health professional.
                </li>
                <li>
                  <strong className="text-foreground">NO MEDICAL ADVICE:</strong> SootheIQ does NOT provide medical advice, mental health diagnosis, treatment recommendations, or crisis intervention services. Nothing on this platform should be construed as professional medical or mental health advice.
                </li>
                <li>
                  <strong className="text-foreground">EMERGENCY SITUATIONS:</strong> This platform is NOT designed for emergencies. If you are experiencing a mental health crisis, suicidal thoughts, thoughts of harming yourself or others, or any medical emergency, <strong>IMMEDIATELY stop using this platform and contact emergency services</strong> (dial 911 in the USA, 112 in Europe, 100 in India, or your local emergency number) or a crisis helpline such as 988 Suicide & Crisis Lifeline (USA), Lifeline 13 11 14 (Australia), or KIRAN 1800-599-0019 (India).
                </li>
                <li>
                  <strong className="text-foreground">NOT A REPLACEMENT:</strong> Our platform is designed to complement, NOT replace, professional mental health care. You should ALWAYS consult with qualified mental health professionals for diagnosis, treatment, or serious mental health concerns.
                </li>
                <li>
                  <strong className="text-foreground">NO GUARANTEE OF RESULTS:</strong> We make NO guarantees, warranties, or promises about the effectiveness of our platform for improving your mental health, reducing symptoms, or achieving any specific outcome.
                </li>
                <li>
                  <strong className="text-foreground">AI LIMITATIONS:</strong> Our AI may provide inaccurate, inappropriate, or harmful responses. You are solely responsible for evaluating and acting on (or not acting on) any information provided by the AI.
                </li>
                <li>
                  <strong className="text-foreground">ASSUMPTION OF RISK:</strong> By using this platform, you acknowledge and accept all risks associated with using an AI-based wellness tool, including but not limited to: receiving inaccurate information, experiencing emotional distress, or making decisions that negatively impact your mental health.
                </li>
                <li>
                  <strong className="text-foreground">NO LIABILITY:</strong> We expressly disclaim all liability for any harm, injury, or damages (including death) arising from your use of this platform or reliance on any information provided by our AI companion.
                </li>
              </ul>
              <p className="mt-4 font-bold text-foreground border-t-2 border-red-300 dark:border-red-800 pt-4">
                BY USING SOOTHEIQ, YOU EXPRESSLY ACKNOWLEDGE AND AGREE THAT: (1) You understand this is NOT professional mental healthcare; (2) You will seek professional help for serious mental health concerns; (3) You will contact emergency services in crisis situations; (4) You assume all risks of using this platform; and (5) We have NO LIABILITY for any consequences of your use of this platform.
              </p>
              <p className="mt-3 text-sm font-medium text-foreground">
                IF YOU DO NOT AGREE TO THIS DISCLAIMER, YOU MUST NOT USE THIS PLATFORM.
              </p>
            </div>
          </section>

          {/* Acceptance of Terms */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              1. Acceptance of Terms
            </h2>
            <div className="space-y-3 text-muted-foreground">
              <p>
                By creating an account or using SootheIQ, you agree to:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>These Terms of Service</li>
                <li>Our <Link href="/privacy" className="text-purple-600 dark:text-purple-400 hover:underline">Privacy Policy</Link></li>
                <li>All applicable laws and regulations</li>
              </ul>
              <p className="mt-3">
                If you do not agree to these terms, you may not use our services.
              </p>
            </div>
          </section>

          {/* Eligibility */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              2. Eligibility
            </h2>
            <div className="space-y-3 text-muted-foreground">
              <p>To use SootheIQ, you must:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Be at least 13 years of age</li>
                <li>If under 18, have parental or guardian consent</li>
                <li>Provide accurate and complete registration information</li>
                <li>Not be prohibited from using our services under applicable laws</li>
              </ul>
            </div>
          </section>

          {/* User Account */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              3. User Account and Security
            </h2>
            <div className="space-y-3 text-muted-foreground">
              <p>When you create an account, you are responsible for:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Maintaining the confidentiality of your password</li>
                <li>All activities that occur under your account</li>
                <li>Notifying us immediately of any unauthorized access</li>
                <li>Providing accurate and up-to-date information</li>
              </ul>
              <p className="mt-3">
                We reserve the right to suspend or terminate accounts that violate these terms or engage in fraudulent activity.
              </p>
            </div>
          </section>

          {/* Acceptable Use */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              4. Acceptable Use Policy
            </h2>
            <div className="space-y-3 text-muted-foreground">
              <p>You agree NOT to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Use the platform for illegal purposes or to promote illegal activities</li>
                <li>Harass, abuse, or harm others</li>
                <li>Attempt to gain unauthorized access to our systems or other users' accounts</li>
                <li>Scrape, data mine, or use automated tools to access the platform</li>
                <li>Reverse engineer or attempt to extract source code</li>
                <li>Upload malware, viruses, or malicious code</li>
                <li>Impersonate others or misrepresent your identity</li>
                <li>Share your account credentials with others</li>
                <li>Use the platform to spam or send unsolicited messages</li>
              </ul>
              <p className="mt-3 font-medium text-foreground">
                Violation of this policy may result in immediate account suspension or termination.
              </p>
            </div>
          </section>

          {/* AI Companion Usage */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              5. AI Companion and Content
            </h2>
            <div className="space-y-3 text-muted-foreground">
              <p>
                <strong className="text-foreground">AI Limitations:</strong> Our AI companion is powered by machine learning models that may produce inaccurate, inappropriate, or misleading responses. We do not guarantee the accuracy or appropriateness of AI-generated content.
              </p>
              <p>
                <strong className="text-foreground">Your Responsibility:</strong> You are responsible for how you interpret and act on information provided by the AI companion. Always use your own judgment and consult professionals for important decisions.
              </p>
              <p>
                <strong className="text-foreground">Content Moderation:</strong> We implement safety measures to prevent harmful outputs, but cannot guarantee all content will be appropriate. Please report concerning interactions to support@sootheiq.com.
              </p>
            </div>
          </section>

          {/* User Data and Privacy */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              6. Your Data and Privacy
            </h2>
            <div className="space-y-3 text-muted-foreground">
              <p>
                <strong className="text-foreground">Data Ownership:</strong> You retain ownership of all data you create on SootheIQ (journal entries, mood logs, chat history).
              </p>
              <p>
                <strong className="text-foreground">Data Usage:</strong> By using our platform, you grant us the right to process and store your data as described in our <Link href="/privacy" className="text-purple-600 dark:text-purple-400 hover:underline">Privacy Policy</Link>.
              </p>
              <p>
                <strong className="text-foreground">Data Export and Deletion:</strong> You may export or delete your data at any time through your account settings.
              </p>
            </div>
          </section>

          {/* Subscription and Payments */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              7. Subscription and Payments
            </h2>
            <div className="space-y-3 text-muted-foreground">
              <p>
                <strong className="text-foreground">Free Services:</strong> SootheIQ currently offers free access to core features. We reserve the right to introduce paid features or subscriptions in the future.
              </p>
              <p>
                <strong className="text-foreground">Future Pricing:</strong> If we introduce paid services, existing users will receive advance notice and the opportunity to review new pricing terms before being charged.
              </p>
            </div>
          </section>

          {/* Intellectual Property */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              8. Intellectual Property
            </h2>
            <div className="space-y-3 text-muted-foreground">
              <p>
                All content, features, and functionality of SootheIQ (including but not limited to text, graphics, logos, software, and design) are owned by SootheIQ and protected by copyright, trademark, and other intellectual property laws.
              </p>
              <p>
                You may not copy, modify, distribute, or create derivative works without our express written permission.
              </p>
            </div>
          </section>

          {/* Limitation of Liability */}
          <section className="border-2 border-orange-200 dark:border-orange-900/50 rounded-xl p-6 bg-orange-50/50 dark:bg-orange-900/10">
            <h2 className="text-2xl font-bold mb-4 text-orange-600 dark:text-orange-400">
              9. Disclaimer of Warranties and Limitation of Liability
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <div>
                <p className="font-bold text-foreground uppercase mb-2">
                  DISCLAIMER OF WARRANTIES:
                </p>
                <p>
                  TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, SOOTHEIQ IS PROVIDED "AS IS," "AS AVAILABLE," AND "WITH ALL FAULTS." WE MAKE NO WARRANTIES, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4 mt-2">
                  <li>Warranties of merchantability, fitness for a particular purpose, or non-infringement</li>
                  <li>That the platform will be uninterrupted, secure, or error-free</li>
                  <li>That any content, including AI-generated responses, will be accurate, reliable, or appropriate</li>
                  <li>That the platform will improve your mental health or achieve any specific result</li>
                  <li>That defects will be corrected or that the platform is free of viruses or harmful components</li>
                </ul>
              </div>

              <div>
                <p className="font-bold text-foreground uppercase mb-2">
                  LIMITATION OF LIABILITY:
                </p>
                <p>
                  TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL SOOTHEIQ, ITS OWNERS, DIRECTORS, EMPLOYEES, AGENTS, OR AFFILIATES BE LIABLE FOR ANY DAMAGES WHATSOEVER, INCLUDING BUT NOT LIMITED TO:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4 mt-2">
                  <li>Direct, indirect, incidental, special, consequential, punitive, or exemplary damages</li>
                  <li>Personal injury, emotional distress, or wrongful death</li>
                  <li>Loss of data, revenue, profits, or business opportunities</li>
                  <li>Harm resulting from use, inability to use, or reliance on the platform or AI-generated content</li>
                  <li>Actions taken or not taken based on information provided by the AI</li>
                  <li>Third-party content, services, or links</li>
                  <li>Service interruptions, technical issues, or data breaches</li>
                  <li>Any other losses or damages arising from your use of this platform</li>
                </ul>
                <p className="mt-3 font-bold text-foreground">
                  EVEN IF WE HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
                </p>
              </div>

              <div className="border-t-2 border-orange-300 dark:border-orange-800 pt-3">
                <p className="font-bold text-foreground">
                  MAXIMUM LIABILITY CAP:
                </p>
                <p className="mt-2">
                  To the extent liability cannot be excluded by law, our total aggregate liability for all claims relating to the platform shall not exceed the greater of (a) USD $100 or (b) the amount you paid us in the 12 months prior to the event giving rise to liability. This limitation applies regardless of the legal theory upon which the claim is based.
                </p>
              </div>

              <div className="bg-orange-100 dark:bg-orange-900/30 p-3 rounded border border-orange-300 dark:border-orange-700">
                <p className="text-sm font-semibold text-foreground">
                  SOME JURISDICTIONS DO NOT ALLOW THE EXCLUSION OF IMPLIED WARRANTIES OR LIMITATION OF LIABILITY FOR INCIDENTAL OR CONSEQUENTIAL DAMAGES. IF THESE LAWS APPLY TO YOU, SOME OR ALL OF THE ABOVE DISCLAIMERS, EXCLUSIONS, OR LIMITATIONS MAY NOT APPLY TO YOU, AND YOU MAY HAVE ADDITIONAL RIGHTS. IN SUCH CASES, OUR LIABILITY WILL BE LIMITED TO THE GREATEST EXTENT PERMITTED BY LAW.
                </p>
              </div>
            </div>
          </section>

          {/* Indemnification */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              10. Indemnification
            </h2>
            <div className="space-y-3 text-muted-foreground">
              <p className="font-semibold text-foreground">
                You agree to defend, indemnify, and hold harmless SootheIQ, its owners, directors, officers, employees, agents, contractors, affiliates, and third-party service providers from and against any and all claims, liabilities, damages, losses, costs, expenses, or fees (including reasonable attorneys' fees and legal costs) arising from or related to:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Your use or misuse of the platform</li>
                <li>Your violation of these Terms of Service</li>
                <li>Your violation of any applicable laws or regulations</li>
                <li>Your violation of any third-party rights, including intellectual property rights</li>
                <li>Any content you submit or transmit through the platform</li>
                <li>Any decisions you make based on information from our AI companion</li>
                <li>Any harm to yourself or others arising from your use of the platform</li>
                <li>Any unauthorized access to or use of your account</li>
              </ul>
              <p className="mt-3 font-medium text-foreground">
                This indemnification obligation will survive termination of these Terms and your use of the platform. We reserve the right to assume exclusive defense and control of any matter subject to indemnification by you, in which case you agree to cooperate with our defense of such claim.
              </p>
            </div>
          </section>

          {/* Termination */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              11. Termination
            </h2>
            <div className="space-y-3 text-muted-foreground">
              <p>
                <strong className="text-foreground">Your Rights:</strong> You may terminate your account at any time through your account settings.
              </p>
              <p>
                <strong className="text-foreground">Our Rights:</strong> We may suspend or terminate your account immediately if you violate these terms, engage in fraudulent activity, or for any other reason at our sole discretion.
              </p>
              <p>
                <strong className="text-foreground">Effect of Termination:</strong> Upon termination, your right to use the platform ceases immediately. We may delete your data according to our retention policies.
              </p>
            </div>
          </section>

          {/* Changes to Terms */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              12. Changes to These Terms
            </h2>
            <p className="text-muted-foreground">
              We reserve the right to modify these Terms of Service at any time. We will notify users of material changes by email or through the platform. Continued use of SootheIQ after changes constitutes acceptance of the new terms.
            </p>
          </section>

          {/* Governing Law */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              13. Governing Law and Dispute Resolution
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <div>
                <p className="font-semibold text-foreground mb-2">Governing Law:</p>
                <p>
                  These Terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions. However, if you are a resident of a jurisdiction outside India, the mandatory consumer protection laws of your jurisdiction may also apply to the extent they provide you with greater protections.
                </p>
              </div>

              <div>
                <p className="font-semibold text-foreground mb-2">Jurisdiction and Venue:</p>
                <p>
                  Subject to the arbitration clause below (where permitted), you agree that any legal action or proceeding arising out of or relating to these Terms or the platform shall be brought exclusively in the courts located in Delhi, India, and you irrevocably consent to the jurisdiction of such courts.
                </p>
              </div>

              <div>
                <p className="font-semibold text-foreground mb-2">Dispute Resolution:</p>
                <p>
                  <strong className="text-foreground">Informal Resolution:</strong> Before filing any formal dispute, you agree to first contact us at legal@sootheiq.com and attempt to resolve the dispute informally for at least 30 days.
                </p>
                <p className="mt-2">
                  <strong className="text-foreground">Arbitration (Where Permitted):</strong> If informal resolution fails and arbitration is permitted in your jurisdiction, you agree that disputes will be resolved through binding arbitration in accordance with the applicable arbitration rules in your jurisdiction. Where arbitration is not permitted by law (such as in the EU), this clause shall not apply and disputes shall be resolved in courts of competent jurisdiction.
                </p>
                <p className="mt-2">
                  <strong className="text-foreground">Class Action Waiver:</strong> To the extent permitted by law, you agree that disputes must be brought on an individual basis only, and not as a plaintiff or class member in any purported class, consolidated, or representative proceeding. Class arbitrations, class actions, private attorney general actions, and consolidation with other arbitrations are not permitted.
                </p>
                <p className="mt-2 text-sm italic">
                  Note: Some jurisdictions (including the EU, UK, and Australia) do not permit mandatory arbitration clauses or class action waivers for consumer contracts. If you are a resident of such a jurisdiction, these provisions shall not apply to you, and you retain all rights provided by applicable consumer protection laws.
                </p>
              </div>
            </div>
          </section>

          {/* Severability */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              14. Severability and Survival
            </h2>
            <div className="space-y-3 text-muted-foreground">
              <p>
                <strong className="text-foreground">Severability:</strong> If any provision of these Terms is found to be unenforceable, invalid, or illegal by a court of competent jurisdiction, such provision shall be modified to the minimum extent necessary to make it enforceable, valid, and legal while preserving its intent. If such modification is not possible, the provision shall be severed from these Terms, and the remaining provisions shall continue in full force and effect.
              </p>
              <p>
                <strong className="text-foreground">Survival:</strong> All provisions of these Terms which by their nature should survive termination shall survive, including but not limited to: ownership provisions, warranty disclaimers, limitations of liability, indemnification obligations, and dispute resolution provisions.
              </p>
            </div>
          </section>

          {/* Entire Agreement */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              15. Entire Agreement and Waiver
            </h2>
            <div className="space-y-3 text-muted-foreground">
              <p>
                <strong className="text-foreground">Entire Agreement:</strong> These Terms of Service, together with our Privacy Policy, constitute the entire agreement between you and SootheIQ regarding your use of the platform and supersede all prior or contemporaneous understandings, agreements, representations, and warranties, whether written or oral.
              </p>
              <p>
                <strong className="text-foreground">No Waiver:</strong> Our failure to enforce any right or provision of these Terms shall not be deemed a waiver of such right or provision. No waiver of any term shall be deemed a further or continuing waiver of such term or any other term.
              </p>
              <p>
                <strong className="text-foreground">Assignment:</strong> You may not assign or transfer these Terms or your rights hereunder without our prior written consent. We may assign these Terms without restriction. Any attempted transfer or assignment in violation of this section shall be null and void.
              </p>
            </div>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">
              16. Contact Us
            </h2>
            <div className="text-muted-foreground space-y-2">
              <p>If you have questions about these Terms of Service, please contact us:</p>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                <p><strong className="text-foreground">Email:</strong> legal@sootheiq.com</p>
                <p><strong className="text-foreground">Support:</strong> support@sootheiq.com</p>
                <p><strong className="text-foreground">Website:</strong> <Link href="/" className="text-purple-600 dark:text-purple-400 hover:underline">www.sootheiq.com</Link></p>
              </div>
            </div>
          </section>

          {/* Acknowledgment */}
          <section className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <p className="text-sm text-blue-800 dark:text-blue-300">
                <strong>By using SootheIQ, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service and our Privacy Policy.</strong>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
