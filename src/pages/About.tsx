import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Users, Target, Heart } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            About Us
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Empowering students through shared knowledge and collaborative learning
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <GraduationCap className="h-8 w-8 text-primary" />
                <CardTitle className="text-2xl">Our Mission</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                Submit Private Academy was created to build a thriving community where students can share their knowledge 
                and help each other succeed. We believe that education is a collaborative journey, and by sharing quality 
                notes and study materials, we can all achieve more together.
              </p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <Users className="h-6 w-6 text-primary mb-2" />
                <CardTitle>Community First</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Built by students, for students. We prioritize community needs and feedback.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Target className="h-6 w-6 text-primary mb-2" />
                <CardTitle>Quality Focus</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Every submission is reviewed to maintain high standards of academic excellence.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Heart className="h-6 w-6 text-primary mb-2" />
                <CardTitle>Reward System</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  We value contributions and reward students who share their knowledge with the community.
                </CardDescription>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl">Our Values</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-muted-foreground">
                <span className="font-semibold text-foreground">Collaboration:</span> We believe in the power of working together and supporting each other's academic goals.
              </p>
              <p className="text-muted-foreground">
                <span className="font-semibold text-foreground">Quality:</span> We maintain high standards for all shared materials to ensure maximum value for our community.
              </p>
              <p className="text-muted-foreground">
                <span className="font-semibold text-foreground">Integrity:</span> We promote academic honesty and ethical sharing of educational resources.
              </p>
              <p className="text-muted-foreground">
                <span className="font-semibold text-foreground">Accessibility:</span> We strive to make quality education resources available to all students.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
