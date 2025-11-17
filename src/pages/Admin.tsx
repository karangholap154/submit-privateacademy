import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';
import { CheckCircle, XCircle, ExternalLink, Trash2 } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Users, DollarSign } from 'lucide-react';

interface Note {
  id: string;
  title: string;
  subject: string;
  description: string | null;
  file_url: string | null;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
  profiles: {
    email: string;
    full_name: string | null;
  };
}

interface UserProfile {
  id: string;
  email: string;
  full_name: string | null;
  pvt_coins: number;
  upi_id: string | null;
  created_at: string;
}

interface PayoutRequest {
  id: string;
  user_id: string;
  amount: number;
  upi_id: string;
  status: 'pending' | 'paid' | 'rejected';
  created_at: string;
  profiles: {
    email: string;
    full_name: string | null;
  };
}

export default function Admin() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [payoutRequests, setPayoutRequests] = useState<PayoutRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');
  const [activeTab, setActiveTab] = useState('notes');

  useEffect(() => {
    fetchNotes();
    fetchUsers();
    fetchPayoutRequests();
  }, [statusFilter]);

  const fetchNotes = async () => {
    try {
      let query = supabase
        .from('notes')
        .select('*, profiles(email, full_name)')
        .order('created_at', { ascending: false });

      if (statusFilter !== 'all') {
        query = query.eq('status', statusFilter);
      }

      const { data, error } = await query;

      if (error) throw error;
      setNotes((data || []) as Note[]);
    } catch (error) {
      console.error('Error fetching notes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (noteId: string) => {
    try {
      const note = notes.find((n) => n.id === noteId);
      if (!note) return;

      // Update note status
      const { error: noteError } = await supabase
        .from('notes')
        .update({ status: 'approved' })
        .eq('id', noteId);

      if (noteError) throw noteError;

      // Award 1 PVT Coin to the user
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('pvt_coins, id')
        .eq('email', note.profiles.email)
        .single();

      if (profileError) throw profileError;

      const { error: updateError } = await supabase
        .from('profiles')
        .update({ pvt_coins: (profileData.pvt_coins || 0) + 1 })
        .eq('id', profileData.id);

      if (updateError) throw updateError;

      // Create transaction record
      const { error: transactionError } = await supabase
        .from('coin_transactions')
        .insert({
          user_id: profileData.id,
          amount: 1,
          type: 'earned',
          note_id: noteId,
          description: 'Note approved',
        });

      if (transactionError) throw transactionError;

      toast({
        title: 'Note approved',
        description: 'The note has been approved and 1 PVT Coin awarded to the user.',
      });

      setNotes(notes.filter((note) => note.id !== noteId));
    } catch (error: any) {
      toast({
        title: 'Failed to approve',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  const handleReject = async (noteId: string) => {
    try {
      const { error } = await supabase
        .from('notes')
        .update({ status: 'rejected' })
        .eq('id', noteId);

      if (error) throw error;

      toast({
        title: 'Note rejected',
        description: 'The note has been rejected.',
      });

      setNotes(notes.filter((note) => note.id !== noteId));
    } catch (error: any) {
      toast({
        title: 'Failed to reject',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  const handleDelete = async (noteId: string) => {
    if (!confirm('Are you sure you want to delete this note? This action cannot be undone.')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('notes')
        .delete()
        .eq('id', noteId);

      if (error) throw error;

      toast({
        title: 'Note deleted',
        description: 'The note has been permanently deleted.',
      });

      setNotes(notes.filter((note) => note.id !== noteId));
    } catch (error: any) {
      toast({
        title: 'Failed to delete',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  const fetchUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setUsers((data || []) as UserProfile[]);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchPayoutRequests = async () => {
    try {
      const { data, error } = await supabase
        .from('payout_requests')
        .select('*, profiles(email, full_name)')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPayoutRequests((data || []) as PayoutRequest[]);
    } catch (error) {
      console.error('Error fetching payout requests:', error);
    }
  };

  const handleMarkPaid = async (payoutId: string) => {
    const payout = payoutRequests.find((p) => p.id === payoutId);
    if (!payout) return;

    try {
      // Update payout status
      const { error: payoutError } = await supabase
        .from('payout_requests')
        .update({ status: 'paid' })
        .eq('id', payoutId);

      if (payoutError) throw payoutError;

      // Deduct coins from user
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('pvt_coins')
        .eq('id', payout.user_id)
        .single();

      if (profileError) throw profileError;

      const { error: updateError } = await supabase
        .from('profiles')
        .update({ pvt_coins: Math.max(0, (profileData.pvt_coins || 0) - payout.amount) })
        .eq('id', payout.user_id);

      if (updateError) throw updateError;

      // Create transaction record
      const { error: transactionError } = await supabase
        .from('coin_transactions')
        .insert({
          user_id: payout.user_id,
          amount: payout.amount,
          type: 'deducted',
          description: 'Payout processed',
        });

      if (transactionError) throw transactionError;

      toast({
        title: 'Payout Processed',
        description: 'The payout has been marked as paid and coins deducted.',
      });

      fetchPayoutRequests();
      fetchUsers();
    } catch (error: any) {
      toast({
        title: 'Failed to process payout',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Manage notes, users, and payouts
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
        <TabsList>
          <TabsTrigger value="notes">Notes</TabsTrigger>
          <TabsTrigger value="users">
            <Users className="h-4 w-4 mr-2" />
            Users
          </TabsTrigger>
          <TabsTrigger value="payouts">
            <DollarSign className="h-4 w-4 mr-2" />
            Payouts
          </TabsTrigger>
        </TabsList>

        <TabsContent value="notes" className="mt-6">
          <Tabs value={statusFilter} onValueChange={(value) => setStatusFilter(value as any)} className="mb-8">
            <TabsList>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="approved">Approved</TabsTrigger>
              <TabsTrigger value="rejected">Rejected</TabsTrigger>
              <TabsTrigger value="all">All</TabsTrigger>
            </TabsList>
          </Tabs>

          {notes.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <CheckCircle className="mb-4 h-12 w-12 text-muted-foreground" />
                <h3 className="mb-2 text-xl font-semibold">All caught up!</h3>
                <p className="text-muted-foreground">
                  There are no pending submissions to review.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {notes.map((note) => (
                <Card key={note.id}>
                  <CardHeader>
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-xl">{note.title}</CardTitle>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline">{note.subject}</Badge>
                          <Badge 
                            variant={note.status === 'approved' ? 'default' : note.status === 'rejected' ? 'destructive' : 'secondary'}
                          >
                            {note.status}
                          </Badge>
                          <Badge variant="secondary">
                            By: {note.profiles.full_name || note.profiles.email}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {note.status === 'pending' && (
                          <>
                            <Button
                              size="sm"
                              variant="default"
                              onClick={() => handleApprove(note.id)}
                              className="gap-1"
                            >
                              <CheckCircle className="h-4 w-4" />
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleReject(note.id)}
                              className="gap-1"
                            >
                              <XCircle className="h-4 w-4" />
                              Reject
                            </Button>
                          </>
                        )}
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDelete(note.id)}
                          className="gap-1 border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
                        >
                          <Trash2 className="h-4 w-4" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {note.description && (
                      <p className="text-sm text-muted-foreground">
                        {note.description}
                      </p>
                    )}
                    {note.file_url && (
                      <a
                        href={note.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
                      >
                        View File <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    <p className="text-xs text-muted-foreground">
                      Submitted {new Date(note.created_at).toLocaleDateString()}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="users" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>All Users</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>PVT Coins</TableHead>
                    <TableHead>UPI ID</TableHead>
                    <TableHead>Joined</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">
                        {user.full_name || 'N/A'}
                      </TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{user.pvt_coins} coins</Badge>
                      </TableCell>
                      <TableCell className="font-mono text-sm">
                        {user.upi_id || 'Not set'}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {new Date(user.created_at).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payouts" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Payout Requests</CardTitle>
            </CardHeader>
            <CardContent>
              {payoutRequests.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  No payout requests yet
                </p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>UPI ID</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {payoutRequests.map((payout) => (
                      <TableRow key={payout.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">
                              {payout.profiles.full_name || 'N/A'}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {payout.profiles.email}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">₹{payout.amount}</TableCell>
                        <TableCell className="font-mono text-sm">
                          {payout.upi_id}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              payout.status === 'paid'
                                ? 'default'
                                : payout.status === 'rejected'
                                ? 'destructive'
                                : 'secondary'
                            }
                          >
                            {payout.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {new Date(payout.created_at).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          {payout.status === 'pending' && (
                            <Button
                              size="sm"
                              onClick={() => handleMarkPaid(payout.id)}
                            >
                              Mark as Paid
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
