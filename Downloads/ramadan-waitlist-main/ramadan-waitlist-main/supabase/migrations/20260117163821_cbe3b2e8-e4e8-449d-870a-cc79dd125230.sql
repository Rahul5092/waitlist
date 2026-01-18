-- Drop existing authenticated-only policies
DROP POLICY IF EXISTS "Employees can view all customers" ON public.waitlist_customers;
DROP POLICY IF EXISTS "Employees can insert customers" ON public.waitlist_customers;
DROP POLICY IF EXISTS "Employees can update customers" ON public.waitlist_customers;
DROP POLICY IF EXISTS "Employees can delete customers" ON public.waitlist_customers;

-- Create public access policies (anyone can access)
CREATE POLICY "Public can view all customers"
  ON public.waitlist_customers
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public can insert customers"
  ON public.waitlist_customers
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Public can update customers"
  ON public.waitlist_customers
  FOR UPDATE
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public can delete customers"
  ON public.waitlist_customers
  FOR DELETE
  TO anon, authenticated
  USING (true);