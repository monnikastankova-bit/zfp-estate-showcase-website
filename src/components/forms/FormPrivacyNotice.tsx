import { Link } from "react-router-dom";
import { useLang } from "@/i18n/LanguageContext";

interface FormPrivacyNoticeProps {
  showMarketingCheckbox?: boolean;
  marketingChecked?: boolean;
  onMarketingChange?: (checked: boolean) => void;
  className?: string;
}

export const FormPrivacyNotice = ({
  showMarketingCheckbox = true,
  marketingChecked = false,
  onMarketingChange,
  className = "",
}: FormPrivacyNoticeProps) => {
  const { lang } = useLang();

  return (
    <div className={`space-y-3 ${className}`}>
      {/* Required privacy notice */}
      <p className="text-sm text-foreground/70 font-body leading-relaxed">
        Odesláním formuláře berete na vědomí zpracování osobních údajů v souladu se{" "}
        <Link 
          to={`/${lang}/gdpr`} 
          className="text-accent hover:underline"
        >
          Zásadami ochrany osobních údajů
        </Link>
        .
      </p>

      {/* Legal links */}
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-foreground/60 font-body">
        <Link to={`/${lang}/gdpr`} className="hover:text-accent transition-colors">
          GDPR
        </Link>
        <span>·</span>
        <Link to={`/${lang}/cookies`} className="hover:text-accent transition-colors">
          Cookies
        </Link>
        <span>·</span>
        <Link to={`/${lang}/podminky`} className="hover:text-accent transition-colors">
          Podmínky
        </Link>
      </div>

      {/* Optional marketing consent checkbox */}
      {showMarketingCheckbox && (
        <div className="flex items-start gap-3 pt-1">
          <input
            type="checkbox"
            id="marketing-consent"
            checked={marketingChecked}
            onChange={(e) => onMarketingChange?.(e.target.checked)}
            className="mt-0.5 accent-accent"
          />
          <label 
            htmlFor="marketing-consent" 
            className="text-sm text-foreground/70 font-body cursor-pointer"
          >
            Souhlasím se zasíláním marketingových sdělení.
          </label>
        </div>
      )}
    </div>
  );
};
