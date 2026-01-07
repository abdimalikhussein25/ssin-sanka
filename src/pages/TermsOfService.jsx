import PageHeader from '../components/layout/PageHeader'

function TermsOfService() {
  return (
    <div>
      <PageHeader 
        title="Terms of Service" 
        subtitle="Please read these terms carefully before using our website."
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
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Agreement to Terms</h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  By accessing or using the Somali Social Impact Network (SSIN) website, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Use License</h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  Permission is granted to temporarily download one copy of the materials on SSIN's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                </p>
                <ul className="list-disc list-inside space-y-2 text-sm text-slate-600 ml-4">
                  <li>Modify or copy the materials</li>
                  <li>Use the materials for any commercial purpose or for any public display</li>
                  <li>Attempt to reverse engineer any software contained on the website</li>
                  <li>Remove any copyright or other proprietary notations from the materials</li>
                  <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Disclaimer</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  The materials on SSIN's website are provided on an 'as is' basis. SSIN makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Limitations</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  In no event shall SSIN or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on SSIN's website, even if SSIN or an authorized representative has been notified orally or in writing of the possibility of such damage.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Accuracy of Materials</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  The materials appearing on SSIN's website could include technical, typographical, or photographic errors. SSIN does not warrant that any of the materials on its website are accurate, complete, or current. SSIN may make changes to the materials contained on its website at any time without notice.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Links</h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  SSIN has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by SSIN of the site. Use of any such linked website is at the user's own risk.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Modifications</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  SSIN may revise these terms of service for its website at any time without notice. By using this website you are agreeing to be bound by the then current version of these terms of service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Governing Law</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  These terms and conditions are governed by and construed in accordance with applicable laws. Any disputes relating to these terms and conditions will be subject to the exclusive jurisdiction of the courts of Somalia.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Contact Information</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  If you have any questions about these Terms of Service, please contact us through our contact page or email us at info@ssin.org.
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default TermsOfService

