CREATE OR REPLACE FUNCTION public.touch_campaign_verification_updated_at()
RETURNS trigger LANGUAGE plpgsql SET search_path = public
AS $function$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$function$;
REVOKE ALL ON FUNCTION public.touch_campaign_verification_updated_at() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER campaign_verification_cases_updated_at
  BEFORE UPDATE ON public.campaign_verification_cases
  FOR EACH ROW EXECUTE FUNCTION public.touch_campaign_verification_updated_at();
ALTER PUBLICATION supabase_realtime ADD TABLE public.campaign_verification_cases;