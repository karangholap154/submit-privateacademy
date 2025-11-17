import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Terms() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Terms & Conditions
          </h1>
          <p className="text-sm text-muted-foreground">Last updated: November 2025</p>
        </div>

        <Card className="max-w-4xl mx-auto">
          <CardContent className="prose prose-sm max-w-none mt-6 space-y-6 text-muted-foreground">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">1. Acceptance of Terms</h2>
              <p>
                By accessing and using Submit Private Academy, you accept and agree to be bound by the terms and 
                provision of this agreement. If you do not agree to abide by these terms, please do not use this service.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">2. User Responsibilities</h2>
              <p>Users are responsible for:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Ensuring all uploaded content is original or properly attributed</li>
                <li>Maintaining the confidentiality of their account credentials</li>
                <li>Complying with all applicable laws and regulations</li>
                <li>Not sharing copyrighted material without permission</li>
                <li>Using the platform for educational purposes only</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">3. Content Guidelines</h2>
              <p>
                All uploaded content must be educational in nature and appropriate for an academic setting. We reserve 
                the right to remove any content that violates our guidelines or applicable laws.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">4. Intellectual Property</h2>
              <p>
                Users retain ownership of the content they upload but grant Submit Private Academy a license to 
                display and distribute the content through our platform. Users must have the right to share any 
                content they upload.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">5. Coin System</h2>
              <p>
                PVT coins are a virtual currency used within the platform. Coins have no real-world monetary value 
                and cannot be exchanged for cash. We reserve the right to adjust coin values and policies as needed.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">6. Account Termination</h2>
              <p>
                We reserve the right to terminate or suspend accounts that violate these terms, engage in fraudulent 
                activity, or misuse the platform.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">7. Disclaimer of Warranties</h2>
              <p>
                The service is provided "as is" without warranties of any kind. We do not guarantee the accuracy, 
                completeness, or usefulness of any content on the platform.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">8. Limitation of Liability</h2>
              <p>
                Submit Private Academy shall not be liable for any indirect, incidental, special, consequential, or 
                punitive damages resulting from your use of the service.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">9. Changes to Terms</h2>
              <p>
                We reserve the right to modify these terms at any time. Continued use of the platform after changes 
                constitutes acceptance of the modified terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">10. Contact Information</h2>
              <p>
                For questions about these terms, please contact us through our Contact page or email 
                support@submitprivate.academy.
              </p>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
