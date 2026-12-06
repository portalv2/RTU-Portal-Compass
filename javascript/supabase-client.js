import { createClient } from "https://esm.sh/@supabase/supabase-js@2.120.0";

const supabaseUrl = "https://lvmeffwqhddvgcbrerhi.supabase.co";
const supabasePublishableKey = "sb_publishable_cHZJ3oHSuecgkLcxdCElVQ_6lLaYC6Y";

export const supabase = createClient(supabaseUrl, supabasePublishableKey);
