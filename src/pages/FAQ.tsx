import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FAQ() {
  const faqs = [
    {
      question: "How do I earn coins?",
      answer: "You earn coins by uploading quality notes that get approved by our admin team. Each approved submission earns you PVT coins that can be used to access other students' notes."
    },
    {
      question: "How long does the review process take?",
      answer: "Our admin team typically reviews submissions within 24-48 hours. You'll receive a notification once your notes are approved or if any changes are needed."
    },
    {
      question: "What types of notes can I upload?",
      answer: "You can upload lecture notes, study guides, summaries, practice problems, and other educational materials in PDF format. All content must be original or properly attributed."
    },
    {
      question: "Can I download notes for free?",
      answer: "Some notes may be available for free, but most require coins. You can earn coins by uploading your own notes or purchase additional coins through your wallet."
    },
    {
      question: "What happens if my notes are rejected?",
      answer: "If your notes don't meet our quality standards, you'll receive feedback from the admin team explaining what needs to be improved. You can revise and resubmit."
    },
    {
      question: "How do I check my coin balance?",
      answer: "You can view your current balance and transaction history in the Wallet section of your account. This shows both earned and spent coins."
    },
    {
      question: "Can I edit my uploaded notes?",
      answer: "Once notes are approved and published, they cannot be edited. However, you can upload a revised version as a new submission."
    },
    {
      question: "Is my personal information secure?",
      answer: "Yes, we take security seriously. All your personal data is encrypted and stored securely. We never share your information with third parties without your consent."
    },
    {
      question: "What file formats are supported?",
      answer: "Currently, we support PDF files for note uploads. Make sure your files are clearly readable and well-organized before submission."
    },
    {
      question: "How do I report inappropriate content?",
      answer: "If you find content that violates our guidelines, please contact us immediately through the Contact page with details about the content in question."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about Submit Private Academy
          </p>
        </div>

        <Card className="max-w-3xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl">Common Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        <div className="max-w-3xl mx-auto mt-8 text-center">
          <p className="text-muted-foreground">
            Can't find what you're looking for?{" "}
            <a href="/contact" className="text-primary hover:underline font-medium">
              Contact us
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
