import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";

export function SignInRequiredDialog({ open, onOpenChange, action }: { open: boolean; onOpenChange: (v: boolean) => void; action: string }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Sign in required</DialogTitle>
          <DialogDescription>You need a free Samaaj account to {action}.</DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Link to="/auth"><Button className="bg-gradient-gold text-gold-foreground">Sign In / Join</Button></Link>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
