-- Create table for waitlist customers
CREATE TABLE public.waitlist_customers (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  adults INTEGER NOT NULL DEFAULT 1,
  kids_k1 INTEGER NOT NULL DEFAULT 0,
  kids_k2 INTEGER NOT NULL DEFAULT 0,
  is_paid BOOLEAN NOT NULL DEFAULT false,
  zone TEXT,
  entry_date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.waitlist_customers ENABLE ROW LEVEL SECURITY;

-- Since this is employee-only system, allow all authenticated operations
CREATE POLICY "Employees can view all customers"
  ON public.waitlist_customers
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Employees can insert customers"
  ON public.waitlist_customers
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Employees can update customers"
  ON public.waitlist_customers
  FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Employees can delete customers"
  ON public.waitlist_customers
  FOR DELETE
  TO authenticated
  USING (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_waitlist_customers_updated_at
  BEFORE UPDATE ON public.waitlist_customers
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();