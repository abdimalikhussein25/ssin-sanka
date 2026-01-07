import PageHeader from '../components/layout/PageHeader'

function PrivacyPolicy() {
  return (
    <div>
      <PageHeader 
        title="Privacy Policy" 
        subtitle="Your privacy is important to us. Learn how we protect and handle your information."
      />

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-slate max-w-none">
            <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl shadow-sm p-8 border border-gray-200 mb-8">
              <p className="text-sm text-slate-600 leading-relaxed">
                <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>

            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Introduction</h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  The Somali Social Impact Network (SSIN) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Information We Collect</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">Personal Information</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      We may collect personal information that you voluntarily provide to us when you:
                    </p>
                    <ul className="list-disc list-inside mt-2 space-y-2 text-sm text-slate-600 ml-4">
                      <li>Register for our programs or events</li>
                      <li>Subscribe to our newsletter</li>
                      <li>Contact us through our contact form</li>
                      <li>Apply for volunteer or job positions</li>
                      <li>Make a donation</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">Automatically Collected Information</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      When you visit our website, we may automatically collect certain information about your device, including information about your web browser, IP address, time zone, and some of the cookies that are installed on your device.
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">How We Use Your Information</h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc list-inside space-y-2 text-sm text-slate-600 ml-4">
                  <li>Provide, operate, and maintain our website</li>
                  <li>Improve, personalize, and expand our website</li>
                  <li>Understand and analyze how you use our website</li>
                  <li>Develop new programs and services</li>
                  <li>Communicate with you, including for customer service and updates</li>
                  <li>Process your applications and requests</li>
                  <li>Send you newsletters and updates (with your consent)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Information Sharing and Disclosure</h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
                </p>
                <ul className="list-disc list-inside space-y-2 text-sm text-slate-600 ml-4">
                  <li>With your explicit consent</li>
                  <li>To comply with legal obligations</li>
                  <li>To protect our rights and safety</li>
                  <li>With service providers who assist us in operating our website</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Data Security</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  We implement appropriate technical and organizational security measures to protect your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Your Rights</h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  You have the right to:
                </p>
                <ul className="list-disc list-inside space-y-2 text-sm text-slate-600 ml-4">
                  <li>Access your personal information</li>
                  <li>Correct inaccurate information</li>
                  <li>Request deletion of your information</li>
                  <li>Object to processing of your information</li>
                  <li>Withdraw consent at any time</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Cookies</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Our website may use cookies to enhance your experience. You can choose to disable cookies through your browser settings, though this may affect website functionality.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Changes to This Privacy Policy</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Contact Us</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  If you have any questions about this Privacy Policy, please contact us through our contact page or email us at info@ssin.org.
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PrivacyPolicy

