import { useState } from "react";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";
import { Moon, Lock, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface PinGateProps {
  onSuccess: () => void;
}

const PinGate = ({ onSuccess }: PinGateProps) => {
  const [pin, setPin] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  const handleVerify = async () => {
    if (pin.length !== 4) {
      toast.error("Please enter a 4-digit PIN");
      return;
    }

    setIsVerifying(true);
    try {
      const { data, error } = await supabase.functions.invoke("verify-pin", {
        body: { pin },
      });

      if (error) {
        toast.error("Failed to verify PIN");
        return;
      }

      if (data.valid) {
        sessionStorage.setItem("pin_verified", "true");
        onSuccess();
      } else {
        toast.error("Invalid PIN. Please try again.");
        setPin("");
      }
    } catch (error) {
      toast.error("Failed to verify PIN");
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-border bg-card p-8 shadow-soft text-center space-y-6">
          {/* Logo */}
          <div className="flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary">
              <Moon className="h-8 w-8 text-primary-foreground" />
            </div>
          </div>

          {/* Title */}
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              Ramadan Waitlist
            </h1>
            <p className="mt-2 text-muted-foreground">
              Enter the access PIN to continue
            </p>
          </div>

          {/* PIN Input */}
          <div className="flex justify-center">
            <InputOTP
              maxLength={4}
              value={pin}
              onChange={setPin}
              onComplete={handleVerify}
            >
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
              </InputOTPGroup>
            </InputOTP>
          </div>

          {/* Submit Button */}
          <Button
            onClick={handleVerify}
            disabled={pin.length !== 4 || isVerifying}
            className="w-full"
          >
            {isVerifying ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Verifying...
              </>
            ) : (
              <>
                <Lock className="mr-2 h-4 w-4" />
                Unlock
              </>
            )}
          </Button>

          {/* Footer */}
          <p className="text-xs text-muted-foreground">
            2026 Season • Feb 17 - Mar 20
          </p>
        </div>
      </div>
    </div>
  );
};

export default PinGate;
