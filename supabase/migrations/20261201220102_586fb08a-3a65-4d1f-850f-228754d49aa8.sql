DROP FUNCTION public.ensure_campaign_verification_case(text, uuid, uuid, uuid);

CREATE OR REPLACE FUNCTION public.seed_campaign_verification_case()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $function$
DECLARE
  _advertiser uuid;
  _source text;
  _campaign uuid;
  _package_order uuid;
  _switch_order uuid;
  _eligible boolean := false;
BEGIN
  IF TG_TABLE_NAME = 'campaigns' THEN
    IF TG_OP <> 'UPDATE'
      OR OLD.is_draft = false
      OR NEW.is_draft = true
      OR COALESCE(OLD.budget_remaining, 0) > 0
      OR COALESCE(NEW.budget_remaining, 0) <= 0
      OR NEW.status <> 'pending'
      OR NEW.platform_type NOT IN ('website','mobile_app')
      OR COALESCE(NEW.integration_type, '') = 'external_referral'
      OR COALESCE(NEW.ad_type::text, '') = 'engagement' THEN
      RETURN NEW;
    END IF;
    _advertiser := NEW.advertiser_id;
    _source := 'campaign';
    _campaign := NEW.id;
    _eligible := true;
  ELSIF TG_TABLE_NAME = 'package_orders' THEN
    IF TG_OP <> 'INSERT' OR NEW.total_amount_usd <= 0
      OR NEW.platform NOT IN ('mobile','web')
      OR NEW.status NOT IN ('pending_review','active') THEN
      RETURN NEW;
    END IF;
    _advertiser := NEW.advertiser_id;
    _source := 'package';
    _package_order := NEW.id;
    _eligible := true;
  ELSIF TG_TABLE_NAME = 'switch_offer_orders' THEN
    IF TG_OP <> 'INSERT' OR NEW.status <> 'active' OR NEW.flat_price_usd <= 0 THEN
      RETURN NEW;
    END IF;
    _advertiser := NEW.advertiser_id;
    IF NOT EXISTS (
      SELECT 1 FROM public.advertiser_categories
      WHERE advertiser_id = _advertiser AND advertiser_subtype IN ('app','website','fintech')
    ) THEN
      RETURN NEW;
    END IF;
    _source := 'switch';
    _switch_order := NEW.id;
    _eligible := true;
  END IF;

  IF _eligible
    AND NOT EXISTS (SELECT 1 FROM public.business_verifications WHERE advertiser_id = _advertiser)
    AND NOT EXISTS (SELECT 1 FROM public.campaign_verification_cases WHERE advertiser_id = _advertiser) THEN
    INSERT INTO public.campaign_verification_cases(
      advertiser_id, source, campaign_id, package_order_id, switch_order_id
    ) VALUES (_advertiser, _source, _campaign, _package_order, _switch_order)
    ON CONFLICT (advertiser_id) DO NOTHING;
  END IF;
  RETURN NEW;
END;
$function$;
REVOKE ALL ON FUNCTION public.seed_campaign_verification_case() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER campaign_verification_after_paid_campaign
  AFTER UPDATE OF budget_remaining, status ON public.campaigns
  FOR EACH ROW EXECUTE FUNCTION public.seed_campaign_verification_case();
CREATE TRIGGER campaign_verification_after_package_purchase
  AFTER INSERT ON public.package_orders
  FOR EACH ROW EXECUTE FUNCTION public.seed_campaign_verification_case();
CREATE TRIGGER campaign_verification_after_switch_purchase
  AFTER INSERT ON public.switch_offer_orders
  FOR EACH ROW EXECUTE FUNCTION public.seed_campaign_verification_case();