import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { toast } from '@/hooks/use-toast';
import { Wallet as WalletIcon, TrendingUp, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

interface Transaction {
  id: string;
  amount: number;
  type: 'earned' | 'deducted';
  description: string | null;
  created_at: string;
}

interface PayoutRequest {
  id: string;
  amount: number;
  status: 'pending' | 'paid' | 'rejected';
  created_at: string;
}

export default function Wallet() {
  const { user, profile } = useAuth();
  const [coins, setCoins] = useState(0);
  const [upiId, setUpiId] = useState<string | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [payoutRequests, setPayoutRequests] = useState<PayoutRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [showPayoutDialog, setShowPayoutDialog] = useState(false);
  const [requesting, setRequesting] = useState(false);

  useEffect(() => {
    if (user) {
      fetchWalletData();
    }
  }, [user]);

  const fetchWalletData = async () => {
    try {
      // Fetch profile data
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('pvt_coins, upi_id')
        .eq('id', user?.id)
        .single();

      if (profileError) throw profileError;
      
      setCoins(profileData?.pvt_coins || 0);
      setUpiId(profileData?.upi_id || null);

      // Fetch transactions
      const { data: transactionsData, error: transactionsError } = await supabase
        .from('coin_transactions')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false })
        .limit(20);

      if (transactionsError) throw transactionsError;
      setTransactions((transactionsData || []) as Transaction[]);

      // Fetch payout requests
      const { data: payoutData, error: payoutError } = await supabase
        .from('payout_requests')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false });

      if (payoutError) throw payoutError;
      setPayoutRequests((payoutData || []) as PayoutRequest[]);
    } catch (error) {
      console.error('Error fetching wallet data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRequestPayout = async () => {
    if (!upiId) {
      toast({
        title: 'UPI ID Required',
        description: 'Please add your UPI ID in Settings before requesting a payout.',
        variant: 'destructive',
      });
      return;
    }

    if (coins < 100) {
      toast({
        title: 'Insufficient Balance',
        description: 'You need at least 100 PVT Coins to request a payout.',
        variant: 'destructive',
      });
      return;
    }

    setRequesting(true);
    try {
      const { error } = await supabase
        .from('payout_requests')
        .insert({
          user_id: user?.id,
          amount: 100,
          upi_id: upiId,
          status: 'pending',
        });

      if (error) throw error;

      toast({
        title: 'Payout Requested',
        description: 'Your payout request has been submitted successfully.',
      });

      setShowPayoutDialog(false);
      fetchWalletData();
    } catch (error: any) {
      toast({
        title: 'Request Failed',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setRequesting(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  const totalEarned = transactions
    .filter((t) => t.type === 'earned')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">My Wallet</h1>
        <p className="text-muted-foreground">Manage your PVT Coins and payouts</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Balance</CardTitle>
            <WalletIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{coins} PVT Coins</div>
            <p className="text-xs text-muted-foreground">₹{coins}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Earned</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalEarned} Coins</div>
            <p className="text-xs text-muted-foreground">₹{totalEarned}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">UPI ID</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-sm font-medium truncate">{upiId || 'Not Set'}</div>
            <p className="text-xs text-muted-foreground">
              {upiId ? 'Ready for payouts' : 'Add in Settings'}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Request Payout</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Minimum Payout: 100 PVT Coins (₹100)</p>
              <p className="text-sm text-muted-foreground">Your current balance: {coins} coins</p>
            </div>
            <Button
              onClick={() => setShowPayoutDialog(true)}
              disabled={coins < 100 || !upiId}
              size="lg"
            >
              Request Payout
            </Button>
          </div>
          <div className="bg-muted/50 rounded-lg p-4 flex items-start gap-3">
            <Clock className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
            <p className="text-sm">
              💡 Payments are processed manually by the admin and may take 1–14 days to reflect in your bank account.
            </p>
          </div>
        </CardContent>
      </Card>

      {payoutRequests.length > 0 && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Payout Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {payoutRequests.map((request) => (
                <div
                  key={request.id}
                  className="flex items-center justify-between border-b pb-3 last:border-0"
                >
                  <div>
                    <p className="font-medium">₹{request.amount}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(request.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge
                    variant={
                      request.status === 'paid'
                        ? 'default'
                        : request.status === 'rejected'
                        ? 'destructive'
                        : 'secondary'
                    }
                  >
                    {request.status === 'paid' && <CheckCircle className="h-3 w-3 mr-1" />}
                    {request.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
        </CardHeader>
        <CardContent>
          {transactions.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No transactions yet</p>
          ) : (
            <div className="space-y-3">
              {transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between border-b pb-3 last:border-0"
                >
                  <div>
                    <p className="font-medium">
                      {transaction.type === 'earned' ? '+' : '-'}
                      {transaction.amount} coins
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {transaction.description || 'Note approved'}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(transaction.created_at).toLocaleString()}
                    </p>
                  </div>
                  <Badge variant={transaction.type === 'earned' ? 'default' : 'secondary'}>
                    {transaction.type}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={showPayoutDialog} onOpenChange={setShowPayoutDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Payout Request</DialogTitle>
            <DialogDescription>
              You are about to request a payout of ₹100 (100 PVT Coins)
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <p className="text-sm font-medium">Amount: ₹100</p>
              <p className="text-sm font-medium">UPI ID: {upiId}</p>
            </div>
            <div className="bg-muted/50 rounded-lg p-3">
              <p className="text-sm">
                💡 Payment will be processed manually by admin within 1–14 days
              </p>
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="outline" onClick={() => setShowPayoutDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleRequestPayout} disabled={requesting}>
                {requesting ? 'Requesting...' : 'Confirm Request'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
