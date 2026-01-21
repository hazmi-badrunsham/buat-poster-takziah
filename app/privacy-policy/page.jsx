// app/privacy-policy/page.jsx
import Link from 'next/link';

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="text-center mb-10">
        <h1 className="text-2xl font-bold">January 12, 2026</h1>
        <h2 className="text-xl mt-2 font-semibold">
          Privacy Policy for &quot;Buat Poster Takziah&quot;
        </h2>
        <p className="text-sm text-gray-600 mt-1">Last Updated: 15/01/2026</p>
      </header>

      {/* Back Link */}
      <div className="mb-6">
        <Link href="/" className="text-black underline hover:opacity-80">
          &larr; Back to Home
        </Link>
      </div>

      {/* Main Content */}
      <main className="space-y-8 text-gray-900">
        <p>
          This Privacy Policy describes how the &quot;Buat Poster Takziah&quot; mobile application (&quot;App&quot;) handles your information. We respect your privacy and are committed to being transparent about our practices.
        </p>

        <section>
          <h3 className="text-lg font-semibold mb-2">1. Information We Collect</h3>
          <p className="mb-3">
            The App is designed with a minimal privacy footprint. We do not collect, store, or transmit any personally identifiable information (PII) about our users.
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Images:</strong> All image processing (uploading and editing to create the poster) is done 100% locally on your device. We do not upload, store, or have access to your images on any external server.
            </li>
            <li>
              <strong>Device Information:</strong> Our third-party advertising partners may collect non-personal, anonymized data (such as Advertising ID) to serve relevant ads, as described in Section 3.
            </li>
            <li>
              <strong>No Accounts:</strong> The App does not require registration, login, or the creation of a user account.
            </li>
          </ul>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-2">2. How We Use Your Information</h3>
          <p className="mb-3">
            Since we do not collect your personal information, there is no usage of such data.
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Local Processing:</strong> The sole function of uploading an image is to allow you to edit it into a poster within the App. This entire process occurs in your device's memory and is not shared externally.
            </li>
            <li>
              <strong>Saving Posters:</strong> When you save a created poster, it is stored only in your device's local &quot;Downloads&quot; folder (or the gallery folder you explicitly choose). We do not have access to this saved file or its location.
            </li>
          </ul>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-2">3. Third-Party Services</h3>
          <p className="mb-3">
            The App uses third-party services that may collect limited information:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Google AdMob:</strong> We use Google AdMob to display advertisements within the App. AdMob may use your device's Advertising ID to serve personalized ads. This information is collected and used according to Google's Privacy Policy. You can learn more about how Google uses data and manage your ad preferences here:{' '}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black underline hover:opacity-80"
              >
                https://policies.google.com/privacy
              </a>.
            </li>
          </ul>
          <p className="mt-2">
            We encourage you to review the privacy policies of these third-party providers for more detailed information on their practices.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-2">4. Permissions</h3>
          <p>
            The App requests the following permissions:
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>
              <strong>Storage/Photos & Media Permission:</strong> This is required to read an image from your gallery for editing and to write/save the final poster to your device's storage (e.g., Downloads folder). The App accesses only the specific image you select and the folder where you choose to save the output.
            </li>
          </ul>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-2">5. Data Security</h3>
          <p>
            As all your data (images) remains on your device, its security is protected by your device's own security measures (e.g., lock screen, file encryption). We do not transmit or store your data, so there is no risk of a data breach from our servers.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-2">6. Children's Privacy</h3>
          <p>
            Our App is suitable for a general audience. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with information, please contact us.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-2">7. Changes to This Privacy Policy</h3>
          <p>
            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy within the App and updating the &quot;Last Updated&quot; date. You are advised to review this policy periodically.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-2">8. Contact Us</h3>
          <p>
            If you have any questions or suggestions about this Privacy Policy, please contact us at:
          </p>
          <p className="mt-2">
            <a
              href="mailto:ticherhaz@gmail.com"
              className="text-black underline hover:opacity-80"
            >
              ticherhaz@gmail.com
            </a>
          </p>
        </section>
      </main>
    </div>
  );
}