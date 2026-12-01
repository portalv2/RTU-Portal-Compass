import { createBrowserClient } from "@supabase/ssr";

const supabaseUrl = 'https://lvmeffwqhddvgcbrerhi.supabase.co/rest/v1/';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx2bWVmZndxaGRkdmdjYnJlcmhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5NTY1ODQsImV4cCI6MjExMTUzMjU4NH0.sO87EFpY0Je82w-IxzTjjRKASO4xwkzjDAWTvmHkDog';

export const createClient = () =>
  createBrowserClient(
    supabaseUrl!,
    supabaseKey!,
  );