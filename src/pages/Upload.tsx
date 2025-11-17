import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';
import { Upload as UploadIcon } from 'lucide-react';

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

export default function Upload() {
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    branch: '',
    otherBranch: '',
    semester: '',
    course: '',
    university: '',
    otherUniversity: '',
    collegeName: '',
    description: '',
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type !== 'application/pdf') {
        toast({
          title: 'Invalid file type',
          description: 'Please upload PDF files only.',
          variant: 'destructive',
        });
        return;
      }
      
      setFile(selectedFile);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    if (!file) {
      toast({
        title: 'File required',
        description: 'Please select a file to upload.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      // Upload file to Supabase Storage
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}/${Date.now()}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from('note-files')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('note-files')
        .getPublicUrl(fileName);

      // Insert note record
      const finalBranch = formData.branch === 'Other' ? formData.otherBranch : formData.branch;
      const finalUniversity = formData.university === 'Other' ? formData.otherUniversity : formData.university;
      
      const { error } = await supabase.from('notes').insert({
        user_id: user.id,
        title: formData.title,
        subject: formData.subject,
        branch: finalBranch,
        semester: formData.semester,
        course: formData.course,
        college_name: `${formData.collegeName} - ${finalUniversity}`,
        description: formData.description,
        file_url: publicUrl,
        status: 'pending',
      });

      if (error) throw error;

      toast({
        title: 'Notes submitted!',
        description: 'Your notes have been submitted for review.',
      });

      setFormData({
        title: '',
        subject: '',
        branch: '',
        otherBranch: '',
        semester: '',
        course: '',
        university: '',
        otherUniversity: '',
        collegeName: '',
        description: '',
      });
      setFile(null);
    } catch (error: any) {
      toast({
        title: 'Submission failed',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto max-w-2xl px-4 py-12">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <UploadIcon className="h-6 w-6 text-primary" />
            Upload Study Notes
          </CardTitle>
          <CardDescription>
            Share your notes with the community. All submissions will be reviewed by admins before publication.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                placeholder="e.g., Advanced Calculus - Integration Techniques"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject">Subject Name *</Label>
              <Input
                id="subject"
                placeholder="e.g., Mathematics, Physics, Chemistry"
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="branch">Branch/Department *</Label>
              <Select
                value={formData.branch}
                onValueChange={(value) =>
                  setFormData({ ...formData, branch: value })
                }
                required
              >
                <SelectTrigger id="branch">
                  <SelectValue placeholder="Select branch" />
                </SelectTrigger>
                <SelectContent>
                  {BRANCHES.map((branch) => (
                    <SelectItem key={branch} value={branch}>
                      {branch}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {formData.branch === 'Other' && (
              <div className="space-y-2">
                <Label htmlFor="otherBranch">Specify Branch *</Label>
                <Input
                  id="otherBranch"
                  placeholder="Enter your branch/department"
                  value={formData.otherBranch}
                  onChange={(e) =>
                    setFormData({ ...formData, otherBranch: e.target.value })
                  }
                  required
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="semester">Semester *</Label>
              <Select
                value={formData.semester}
                onValueChange={(value) =>
                  setFormData({ ...formData, semester: value })
                }
                required
              >
                <SelectTrigger id="semester">
                  <SelectValue placeholder="Select semester" />
                </SelectTrigger>
                <SelectContent>
                  {SEMESTERS.map((sem) => (
                    <SelectItem key={sem} value={sem}>
                      {sem}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="course">Course *</Label>
              <Select
                value={formData.course}
                onValueChange={(value) =>
                  setFormData({ ...formData, course: value })
                }
                required
              >
                <SelectTrigger id="course">
                  <SelectValue placeholder="Select course" />
                </SelectTrigger>
                <SelectContent>
                  {COURSES.map((course) => (
                    <SelectItem key={course} value={course}>
                      {course}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="university">University *</Label>
              <Select
                value={formData.university}
                onValueChange={(value) =>
                  setFormData({ ...formData, university: value })
                }
                required
              >
                <SelectTrigger id="university">
                  <SelectValue placeholder="Select university" />
                </SelectTrigger>
                <SelectContent>
                  {UNIVERSITIES.map((university) => (
                    <SelectItem key={university} value={university}>
                      {university}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {formData.university === 'Other' && (
              <div className="space-y-2">
                <Label htmlFor="otherUniversity">Specify University *</Label>
                <Input
                  id="otherUniversity"
                  placeholder="Enter your university name"
                  value={formData.otherUniversity}
                  onChange={(e) =>
                    setFormData({ ...formData, otherUniversity: e.target.value })
                  }
                  required
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="collegeName">College Name *</Label>
              <Input
                id="collegeName"
                placeholder="e.g., XYZ Institute of Technology"
                value={formData.collegeName}
                onChange={(e) =>
                  setFormData({ ...formData, collegeName: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea
                id="description"
                placeholder="Brief description of what these notes cover..."
                rows={3}
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="file">Upload File (PDF Only) *</Label>
              <Input
                id="file"
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                required
              />
              <p className="text-xs text-muted-foreground">
                Only PDF files are accepted. PDF must have a minimum of 25 pages to get approved.
              </p>
              {file && (
                <p className="text-sm text-primary">
                  Selected: {file.name}
                </p>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit Notes'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
