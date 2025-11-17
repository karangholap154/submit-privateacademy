import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BookOpen, Upload, Users, Shield, Search, Eye, FileText, Filter } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { PDFViewer } from '@/components/PDFViewer';

const BRANCHES = [
  'Computer Engineering',
  'Information Technology',
  'Mechanical Engineering',
  'Civil Engineering',
  'Electronics Engineering',
  'Electrical Engineering',
  'Chemical Engineering',
  'Other'
];

const UNIVERSITIES = [
  'Indian Institute of Technology (IIT) Bombay',
  'Indian Institute of Technology (IIT) Delhi',
  'Indian Institute of Technology (IIT) Madras',
  'Indian Institute of Technology (IIT) Kanpur',
  'Indian Institute of Technology (IIT) Kharagpur',
  'National Institute of Technology (NIT) Trichy',
  'National Institute of Technology (NIT) Warangal',
  'Delhi University',
  'Mumbai University',
  'Anna University',
  'Pune University',
  'Jawaharlal Nehru University (JNU)',
  'Birla Institute of Technology and Science (BITS) Pilani',
  'Vellore Institute of Technology (VIT)',
  'Manipal Institute of Technology',
  'Other'
];

const COURSES = ['BE', 'BTech', 'ME', 'MTech', 'BSc', 'MSc', 'MA', 'MBA'];
const SEMESTERS = ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5', 'Sem 6', 'Sem 7', 'Sem 8'];

interface Note {
  id: string;
  title: string;
  subject: string;
  description: string | null;
  file_url: string | null;
  course: string | null;
  branch: string | null;
  semester: string | null;
  college_name: string | null;
  created_at: string;
}

export default function Home() {
  const { user } = useAuth();
  const [notes, setNotes] = useState<Note[]>([]);
  const [filteredNotes, setFilteredNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPDF, setSelectedPDF] = useState<{ url: string; name: string } | null>(null);
  const [filters, setFilters] = useState({
    university: '',
    branch: '',
    semester: '',
    course: ''
  });

  useEffect(() => {
    fetchApprovedNotes();
  }, []);

  useEffect(() => {
    let filtered = notes;

    // Apply search query filter
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (note) =>
          note.title.toLowerCase().includes(query) ||
          note.subject.toLowerCase().includes(query) ||
          note.description?.toLowerCase().includes(query) ||
          note.course?.toLowerCase().includes(query) ||
          note.branch?.toLowerCase().includes(query)
      );
    }

    // Apply university filter
    if (filters.university) {
      filtered = filtered.filter(note => 
        note.college_name?.toLowerCase().includes(filters.university.toLowerCase())
      );
    }

    // Apply branch filter
    if (filters.branch) {
      filtered = filtered.filter(note => note.branch === filters.branch);
    }

    // Apply semester filter
    if (filters.semester) {
      filtered = filtered.filter(note => note.semester === filters.semester);
    }

    // Apply course filter
    if (filters.course) {
      filtered = filtered.filter(note => note.course === filters.course);
    }

    setFilteredNotes(filtered);
  }, [searchQuery, notes, filters]);

  const fetchApprovedNotes = async () => {
    try {
      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .eq('status', 'approved')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setNotes((data || []) as Note[]);
      setFilteredNotes((data || []) as Note[]);
    } catch (error) {
      console.error('Error fetching notes:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="mx-auto max-w-3xl space-y-6">
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
            Welcome to{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Submit Private Academy
            </span>
          </h1>
          <p className="text-xl text-muted-foreground">
            A collaborative platform where students share authentic study notes. 
            Upload your notes, help others learn, and build a thriving academic community.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            {user ? (
              <Link to="/upload">
                <Button size="lg" className="gap-2">
                  <Upload className="h-5 w-5" />
                  Upload Notes
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/auth">
                  <Button size="lg">Get Started</Button>
                </Link>
                <Link to="/auth">
                  <Button size="lg" variant="outline">
                    Sign In
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <Card className="border-2 transition-shadow hover:shadow-lg">
            <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
              <div className="rounded-full bg-primary/10 p-3">
                <Upload className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">Easy Upload</h3>
              <p className="text-sm text-muted-foreground">
                Share your study notes with a simple upload process
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 transition-shadow hover:shadow-lg">
            <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
              <div className="rounded-full bg-accent/10 p-3">
                <Shield className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-lg font-semibold">Quality Control</h3>
              <p className="text-sm text-muted-foreground">
                All submissions reviewed by admins before publication
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 transition-shadow hover:shadow-lg">
            <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
              <div className="rounded-full bg-primary/10 p-3">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">Community Driven</h3>
              <p className="text-sm text-muted-foreground">
                Built by students, for students to help each other succeed
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 transition-shadow hover:shadow-lg">
            <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
              <div className="rounded-full bg-accent/10 p-3">
                <BookOpen className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-lg font-semibold">Organized Learning</h3>
              <p className="text-sm text-muted-foreground">
                Notes categorized by subject for easy discovery
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Available Notes Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="mb-8 space-y-4">
          <h2 className="text-3xl font-bold text-center">Available Study Notes</h2>
          <p className="text-center text-muted-foreground">
            Browse through our collection of verified study notes shared by students
          </p>
          
          {/* Search Bar */}
          <div className="mx-auto max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search by title, subject, course, or branch..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="mx-auto max-w-4xl">
            <Card className="border-2">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Filters</span>
                  {(filters.university || filters.branch || filters.semester || filters.course) && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setFilters({ university: '', branch: '', semester: '', course: '' })}
                      className="ml-auto text-xs h-7"
                    >
                      Clear All
                    </Button>
                  )}
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="space-y-1">
                    <label className="text-xs text-muted-foreground">University</label>
                    <Select
                      value={filters.university}
                      onValueChange={(value) => setFilters({ ...filters, university: value })}
                    >
                      <SelectTrigger className="h-9 bg-background">
                        <SelectValue placeholder="All Universities" />
                      </SelectTrigger>
                      <SelectContent className="bg-background z-50">
                        <SelectItem value=" ">All Universities</SelectItem>
                        {UNIVERSITIES.map((university) => (
                          <SelectItem key={university} value={university}>
                            {university}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-muted-foreground">Branch</label>
                    <Select
                      value={filters.branch}
                      onValueChange={(value) => setFilters({ ...filters, branch: value })}
                    >
                      <SelectTrigger className="h-9 bg-background">
                        <SelectValue placeholder="All Branches" />
                      </SelectTrigger>
                      <SelectContent className="bg-background z-50">
                        <SelectItem value=" ">All Branches</SelectItem>
                        {BRANCHES.map((branch) => (
                          <SelectItem key={branch} value={branch}>
                            {branch}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-muted-foreground">Semester</label>
                    <Select
                      value={filters.semester}
                      onValueChange={(value) => setFilters({ ...filters, semester: value })}
                    >
                      <SelectTrigger className="h-9 bg-background">
                        <SelectValue placeholder="All Semesters" />
                      </SelectTrigger>
                      <SelectContent className="bg-background z-50">
                        <SelectItem value=" ">All Semesters</SelectItem>
                        {SEMESTERS.map((semester) => (
                          <SelectItem key={semester} value={semester}>
                            {semester}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-muted-foreground">Course</label>
                    <Select
                      value={filters.course}
                      onValueChange={(value) => setFilters({ ...filters, course: value })}
                    >
                      <SelectTrigger className="h-9 bg-background">
                        <SelectValue placeholder="All Courses" />
                      </SelectTrigger>
                      <SelectContent className="bg-background z-50">
                        <SelectItem value=" ">All Courses</SelectItem>
                        {COURSES.map((course) => (
                          <SelectItem key={course} value={course}>
                            {course}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        ) : filteredNotes.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <FileText className="mb-4 h-12 w-12 text-muted-foreground" />
              <h3 className="mb-2 text-xl font-semibold">
                {searchQuery ? 'No notes found' : 'No notes available yet'}
              </h3>
              <p className="text-muted-foreground">
                {searchQuery
                  ? 'Try adjusting your search terms'
                  : 'Be the first to share your study notes with the community!'}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredNotes.map((note) => (
              <Card key={note.id} className="flex flex-col transition-shadow hover:shadow-lg">
                <CardHeader>
                  <CardTitle className="text-lg">{note.title}</CardTitle>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <Badge variant="outline">{note.subject}</Badge>
                    {note.course && <Badge variant="secondary">{note.course}</Badge>}
                    {note.semester && <Badge variant="secondary">{note.semester}</Badge>}
                  </div>
                </CardHeader>
                <CardContent className="flex-1 space-y-3">
                  {note.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {note.description}
                    </p>
                  )}
                  {note.branch && (
                    <p className="text-xs text-muted-foreground">
                      <span className="font-medium">Branch:</span> {note.branch}
                    </p>
                  )}
                  {note.college_name && (
                    <p className="text-xs text-muted-foreground line-clamp-1">
                      <span className="font-medium">College:</span> {note.college_name}
                    </p>
                  )}
                  {note.file_url && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedPDF({ url: note.file_url!, name: note.title })}
                      className="w-full"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View PDF
                    </Button>
                  )}
                  <p className="text-xs text-muted-foreground">
                    Added {new Date(note.created_at).toLocaleDateString()}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* CTA Section */}
      {!user && (
        <section className="container mx-auto px-4 py-16">
          <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="flex flex-col items-center gap-6 p-12 text-center">
              <h2 className="text-3xl font-bold">Ready to Get Started?</h2>
              <p className="max-w-2xl text-muted-foreground">
                Join our community of students helping students. Create an account today 
                and start sharing or discovering quality study notes.
              </p>
              <Link to="/auth">
                <Button size="lg" className="gap-2">
                  Create Account
                </Button>
              </Link>
            </CardContent>
          </Card>
        </section>
      )}

      {selectedPDF && (
        <PDFViewer
          fileUrl={selectedPDF.url}
          fileName={selectedPDF.name}
          open={!!selectedPDF}
          onOpenChange={(open) => !open && setSelectedPDF(null)}
        />
      )}
    </div>
  );
}
