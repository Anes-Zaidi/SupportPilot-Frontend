import Link from "next/link";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { config } from "@/app/core";
import { getCurrentSupabaseUser } from "@/app/lib/session";
import { GridBackground } from "./GridBackground";
import { fetchUserAffiliation } from "@/app/actions";
import { 
  Link as LinkIcon, 
  Copy, 
  Check, 
  Share2, 
  Users,
  Gift,
  TrendingUp,
  ExternalLink,
  DollarSign,
  UserPlus
} from "lucide-react";
import { Badge } from "./ui/badge";

interface AffiliationLinkProps {
  className?: string;
  showStats?: boolean;
}

// CopyButton component matching Features style
interface CopyButtonProps {
  text: string;
}

const CopyButton: React.FC<CopyButtonProps> = ({ text }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <Button
      variant="outline"
      onClick={handleCopy}
      className="gap-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-300"
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 text-green-600" />
          Copied!
        </>
      ) : (
        <>
          <Copy className="w-4 h-4" />
          Copy
        </>
      )}
    </Button>
  );
};

// LinkDisplay component matching Features style
interface LinkDisplayProps {
  link: string;
}

const LinkDisplay: React.FC<LinkDisplayProps> = ({ link }) => {
  return (
    <div className="group bg-white border border-gray-200 rounded-2xl p-6 hover:border-blue-300 hover:shadow-xl transition-all duration-300">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center group-hover:bg-blue-100 transition-colors duration-300">
          <LinkIcon className="w-6 h-6 text-blue-600" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="text-xs font-semibold text-blue-700 uppercase tracking-wider mb-1">
            Your Affiliate Link
          </div>
          <Link 
            href={link} 
            className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors duration-200 truncate block"
            target="_blank"
            rel="noopener noreferrer"
          >
            {link}
          </Link>
        </div>
        
        <div className="flex items-center gap-2">
          <CopyButton text={link} />
          <Button
            variant="outline"
            size="sm"
            asChild
            className="border-gray-200 hover:border-blue-300 hover:bg-blue-50"
          >
            <Link href={link} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

// Loading skeleton matching Features style
const AffiliationLinkSkeleton: React.FC = () => (
  <section className="w-full py-20 bg-white" id="affiliation">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-16">
        <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 text-sm font-medium rounded-full mb-6">
          AFFILIATE PROGRAM
        </div>
        <div className="h-12 bg-gray-200 rounded-lg w-96 mx-auto mb-6 animate-pulse" />
        <div className="h-6 bg-gray-200 rounded w-80 mx-auto animate-pulse" />
      </div>
      
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="bg-white border border-gray-200 rounded-2xl p-6 animate-pulse">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-200 rounded-xl" />
            <div className="flex-1 space-y-2">
              <div className="h-3 bg-gray-200 rounded w-24" />
              <div className="h-4 bg-gray-200 rounded w-full" />
            </div>
            <div className="flex gap-2">
              <div className="h-8 w-16 bg-gray-200 rounded" />
              <div className="h-8 w-8 bg-gray-200 rounded" />
            </div>
          </div>
        </div>
        
        <div className="flex gap-4">
          <div className="h-12 bg-gray-200 rounded-xl flex-1 animate-pulse" />
          <div className="h-12 bg-gray-200 rounded-xl flex-1 animate-pulse" />
        </div>
      </div>
    </div>
  </section>
);

export default function AffiliationLink({ 
  className, 
  showStats = true 
}: AffiliationLinkProps) {
  const { t } = useTranslation('landing');
  const [link, setLink] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [affiliationStats, setAffiliationStats] = useState<{
    totalReferrals: number;
    totalEarnings: number;
    activeReferrals: number;
  }>({
    totalReferrals: 0,
    totalEarnings: 0,
    activeReferrals: 0
  });

  useEffect(() => {
    const fetchUserAndLink = async () => {
      try {
        const currentUser = await getCurrentSupabaseUser();
        if (!currentUser) {
          setLoading(false);
          return;
        }
        
        setUser(currentUser);
        setLink(`${config.CLIENT_URL}/affiliateId=${currentUser.id}`);
        
        // Fetch real affiliation stats
        if (showStats) {
          const statsResult = await fetchUserAffiliation(currentUser.id);
          if (statsResult.success && statsResult.data) {
            setAffiliationStats({
              totalReferrals: statsResult.data.invites,
              totalEarnings: statsResult.data.invites * 10, // $10 per referral (example)
              activeReferrals: statsResult.data.invites // For now, same as total
            });
          }
        }
      } catch (error) {
        console.error('Error fetching user:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserAndLink();
  }, [showStats]);

  const handleShare = async () => {
    if (!link) return;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: t('affiliation.shareTitle', 'Join AceKya AI'),
          text: t('affiliation.shareText', 'Check out this amazing AI platform!'),
          url: link,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      // Fallback to copying to clipboard
      try {
        await navigator.clipboard.writeText(link);
      } catch (err) {
        console.error('Failed to copy link:', err);
      }
    }
  };

  if (loading) {
    return <AffiliationLinkSkeleton />;
  }

  if (!link || !user) {
    return (
      <section className="w-full py-20 bg-white relative" id="affiliation">
        <GridBackground 
          className="absolute inset-0"
          gridSize={40}
          opacity={0.08}
          color="rgba(0,0,0,0.08)"
          gradientDirection="radial"
          gradientIntensity="subtle"
        />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Users className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {t('affiliation.loginRequired', 'Login Required')}
            </h3>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full py-20 bg-white relative" id="affiliation">
      <GridBackground 
        className="absolute inset-0"
        gridSize={40}
        opacity={0.08}
        color="rgba(0,0,0,0.08)"
        gradientDirection="radial"
        gradientIntensity="subtle"
      />
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 text-sm font-medium rounded-full mb-6">
            {t('affiliation.badge', 'AFFILIATE PROGRAM')}
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t('affiliation.title', 'Your Affiliate Link')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('affiliation.subtitle', 'Share this link to earn rewards when others join')}
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Link Display */}
          <LinkDisplay link={link} />
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              onClick={handleShare}
              className="flex-1 h-12 gap-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all duration-300"
            >
              <Share2 className="w-5 h-5" />
              {t('affiliation.share', 'Share Link')}
            </Button>
            <Button 
              asChild
              variant="outline"
              className="flex-1 h-12 gap-3 border-gray-200 hover:border-blue-300 hover:bg-blue-50 font-semibold rounded-xl transition-all duration-300"
            >
              <Link href="/affiliate">
                <TrendingUp className="w-5 h-5" />
                {t('affiliation.viewStats', 'View Stats')}
              </Link>
            </Button>
          </div>

          {/* Stats Section */}
          {showStats && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="group bg-white border border-gray-200 rounded-2xl p-6 hover:border-blue-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center group-hover:bg-blue-100 transition-colors duration-300 mb-4">
                  <UserPlus className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{affiliationStats.totalReferrals}</div>
                <div className="text-sm text-gray-600 font-medium">
                  {t('affiliation.totalReferrals', 'Total Referrals')}
                </div>
              </div>
              
              <div className="group bg-white border border-gray-200 rounded-2xl p-6 hover:border-blue-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center group-hover:bg-green-100 transition-colors duration-300 mb-4">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">${affiliationStats.totalEarnings}</div>
                <div className="text-sm text-gray-600 font-medium">
                  {t('affiliation.totalEarnings', 'Total Earnings')}
                </div>
              </div>
              
              <div className="group bg-white border border-gray-200 rounded-2xl p-6 hover:border-blue-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center group-hover:bg-purple-100 transition-colors duration-300 mb-4">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{affiliationStats.activeReferrals}</div>
                <div className="text-sm text-gray-600 font-medium">
                  {t('affiliation.activeReferrals', 'Active Referrals')}
                </div>
              </div>
            </div>
          )}

          {/* Bonus Section */}
          <div className="group bg-white border border-yellow-200 rounded-2xl p-6 hover:border-yellow-300 hover:shadow-xl transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center group-hover:bg-yellow-100 transition-colors duration-300">
                <Gift className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-semibold rounded-full">
                    {t('affiliation.bonus', 'Bonus')}
                  </span>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">
                  {t('affiliation.bonusTitle', 'Earn 20% Commission')}
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {t('affiliation.bonusDescription', 'Get rewarded for every successful referral to AceKya AI. The more you refer, the more you earn!')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
