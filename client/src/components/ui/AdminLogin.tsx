import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, LogOut, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useProperty } from '@/context/PropertyContext';
import { toast } from 'sonner';

export const AdminLogin = () => {
  const navigate = useNavigate();
  const { isAdmin, login, logout } = useProperty();
  const [showDialog, setShowDialog] = useState(false);
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    // Simple password check (in production, use proper authentication)
    if (password === 'admin123') {
      login();
      toast.success('Logged in successfully');
      setShowDialog(false);
      setPassword('');
    } else {
      toast.error('Invalid password');
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
  };

  if (isAdmin) {
    return (
      <div className="flex items-center space-x-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate('/admin')}
          className="border-primary/30 hover:bg-gradient-hover"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Property
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={handleLogout}
          className="border-destructive/30 hover:bg-destructive/10 hover:text-destructive"
          title="Logout"
        >
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <>
      <Button
        variant="outline"
        size="icon"
        onClick={() => setShowDialog(true)}
        className="border-primary/30 hover:bg-gradient-hover"
        title="Admin Login"
      >
        <Lock className="h-4 w-4" />
      </Button>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Admin Login</DialogTitle>
            <DialogDescription>
              Enter admin password to manage properties
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleLogin}>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="border-primary/30"
                  autoFocus
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Demo password: <span className="font-mono font-semibold">admin123</span>
              </p>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setShowDialog(false)}>
                Cancel
              </Button>
              <Button type="submit" className="bg-accent hover:bg-accent-hover">
                Login
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AdminLogin;
