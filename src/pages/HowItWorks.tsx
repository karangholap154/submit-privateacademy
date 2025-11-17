import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, FileCheck, Wallet, Download } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: Upload,
      title: "Upload Your Notes",
      description: "Share your academic notes, study materials, and resources with the community. Simply upload your PDF documents through our easy-to-use interface."
    },
    {
      icon: FileCheck,
      title: "Admin Review",
      description: "Our admin team carefully reviews each submission to ensure quality and relevance. This maintains the high standard of our academic resources."
    },
    {
      icon: Wallet,
      title: "Earn Coins",
      description: "Once approved, you'll earn PVT coins as a reward for your contribution. Your knowledge helps others succeed!"
    },
    {
      icon: Download,
      title: "Access Resources",
      description: "Browse and download notes shared by other students. Use your earned coins or purchase more to access premium content."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            How It Works
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Submit Private Academy makes it easy to share and access quality academic resources. Here's how our platform works:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
          {steps.map((step, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-primary/10">
                    <step.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Step {index + 1}</div>
                    <CardTitle className="text-xl">{step.title}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{step.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="max-w-3xl mx-auto bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl">Why Submit Private Academy?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">📚 Quality Assured</h3>
              <p className="text-muted-foreground">Every note goes through our review process to ensure accuracy and quality.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">💰 Earn While You Learn</h3>
              <p className="text-muted-foreground">Get rewarded for sharing your knowledge with fellow students.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">🤝 Community Driven</h3>
              <p className="text-muted-foreground">Built by students, for students. Help others succeed in their academic journey.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">🔒 Secure & Private</h3>
              <p className="text-muted-foreground">Your documents and information are protected with industry-standard security.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
