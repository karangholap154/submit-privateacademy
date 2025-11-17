import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MapPin, Clock, Instagram, Youtube } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-12">
        <section className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Contact Us
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions about our study notes? Need help with specific subjects?{" "}
            We&apos;re here to support your academic journey.
          </p>
        </section>

        <div className="max-w-5xl mx-auto space-y-8">
          <section className="space-y-6">
            <div className="flex flex-col gap-1">
              <h2 className="text-2xl font-semibold">Get in Touch</h2>
              <p className="text-sm text-muted-foreground">
                We usually respond to all queries within 24 hours.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <Mail className="h-6 w-6 text-primary mb-2" />
                  <CardTitle>Email</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Reach out to us anytime at{" "}
                    <a
                      href="mailto:karangholap@privateacademy.in"
                      className="font-medium text-primary hover:underline"
                    >
                      karangholap@privateacademy.in
                    </a>
                    .
                  </CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <MapPin className="h-6 w-6 text-primary mb-2" />
                  <CardTitle>Location</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Maharashtra, India
                  </CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Clock className="h-6 w-6 text-primary mb-2" />
                  <CardTitle>Response Time</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    We aim to respond to all queries{" "}
                    <span className="font-medium text-foreground">
                      within 24 hours
                    </span>
                    .
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">Connect With Us</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Card className="flex flex-col">
                <CardHeader>
                  <Instagram className="h-6 w-6 text-primary mb-2" />
                  <CardTitle>Instagram</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <CardDescription className="mb-3">
                    Follow us for updates and educational content.
                  </CardDescription>
                  <a
                    href="https://www.instagram.com/privateacademy.in/"
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    Visit Instagram
                  </a>
                </CardContent>
              </Card>

              <Card className="flex flex-col">
                <CardHeader>
                  <Youtube className="h-6 w-6 text-primary mb-2" />
                  <CardTitle>YouTube</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <CardDescription className="mb-3">
                    Subscribe for video tutorials and explanations.
                  </CardDescription>
                  <a
                    href="https://www.youtube.com/@pvtacademy"
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    Visit YouTube
                  </a>
                </CardContent>
              </Card>
            </div>
          </section>

          <section className="max-w-3xl mx-auto">
            <Card className="bg-primary/5 border-primary/20">
              <CardHeader>
                <CardTitle className="text-2xl">
                  Need Specific Study Materials?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  If you&apos;re looking for specific notes or resources that aren&apos;t
                  available on our website, feel free to reach out to us through
                  any of the above channels. We&apos;re constantly expanding our
                  library based on student needs.
                </CardDescription>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
}
