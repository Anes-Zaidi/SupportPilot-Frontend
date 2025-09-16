import {
  Affiliation,
  fetchTopAffiliations,
  fetchUserAffiliation,
  fetchUserAffiliationRank,
} from "@/app/actions";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { 
  Trophy, 
  Users, 
  Crown, 
  Medal, 
  Award, 
  TrendingUp,
  UserPlus
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type LeaderboardProps = {
  currentUserId?: string;
  topN?: number;
  className?: string;
};

// LeaderboardRow component for table rows
interface LeaderboardRowProps {
  affiliation: Affiliation;
  rank: number;
  isCurrentUser?: boolean;
}

const LeaderboardRow: React.FC<LeaderboardRowProps> = ({
  affiliation,
  rank,
  isCurrentUser = false,
}) => {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="text-yellow-600 w-5 h-5" />;
      case 2:
        return <Medal className="text-gray-500 w-5 h-5" />;
      case 3:
        return <Award className="text-amber-600 w-5 h-5" />;
      default:
        return <span className="text-blue-600 font-bold">#{rank}</span>;
    }
  };


  return (
    <motion.tr
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: rank * 0.1 }}
      className={`${isCurrentUser ? 'bg-blue-50 border-blue-200' : ''} hover:bg-muted/50`}
    >
      <TableCell className="font-medium">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8">
            {getRankIcon(rank)}
          </div>
          <span className="text-lg font-bold">#{rank}</span>
        </div>
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10">
            <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${affiliation.username}`} />
            <AvatarFallback className="bg-primary text-primary-foreground">
              {affiliation.username.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-2">
              <span className={`font-semibold ${isCurrentUser ? 'text-primary' : 'text-foreground'}`}>
                {affiliation.username}
              </span>
              {isCurrentUser && (
                <Badge variant="default" className="text-xs">
                  You
                </Badge>
              )}
            </div>
          </div>
        </div>
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-2">
          <UserPlus className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm">
            {affiliation.invites} {affiliation.invites === 1 ? 'referral' : 'referrals'}
          </span>
        </div>
      </TableCell>
    </motion.tr>
  );
};

// Loading skeleton for table
const LeaderboardSkeleton: React.FC = () => (
  <Card>
    <CardContent className="p-0">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Rank</TableHead>
            <TableHead>User</TableHead>
            <TableHead>Referrals</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: 6 }).map((_, i) => (
            <TableRow key={i} className="animate-pulse">
              <TableCell>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-muted rounded" />
                  <div className="h-4 bg-muted rounded w-8" />
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-muted rounded-full" />
                  <div className="h-4 bg-muted rounded w-24" />
                </div>
              </TableCell>
              <TableCell>
                <div className="h-4 bg-muted rounded w-16" />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </CardContent>
  </Card>
);

export const Leaderboard: React.FC<LeaderboardProps> = ({
  currentUserId,
  topN = 5,
  className,
}) => {
  const { t } = useTranslation('landing');
  const [topAffiliations, setTopAffiliations] = useState<Affiliation[]>([]);
  const [currentUserAffiliation, setCurrentUserAffiliation] =
    useState<Affiliation | null>(null);
  const [currentUserRank, setCurrentUserRank] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [topResult, userResult] = await Promise.all([
          fetchTopAffiliations(topN),
          currentUserId ? fetchUserAffiliation(currentUserId) : Promise.resolve({ success: false, data: null })
        ]);

        if (topResult.success) {
          setTopAffiliations(topResult.data);
        }

        if (userResult.success && userResult.data) {
          setCurrentUserAffiliation(userResult.data);
        }
      } catch (error) {
        console.error('Error fetching leaderboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [currentUserId, topN]);

  useEffect(() => {
    if (
      currentUserAffiliation &&
      !topAffiliations.find((a) => a.userId === currentUserAffiliation.userId)
    ) {
      // If current user is not in the top N, fetch their rank
      fetchUserAffiliationRank(currentUserAffiliation.userId).then(
        (result) => result.success && setCurrentUserRank(result.data)
      );
    } else if (currentUserAffiliation) {
      const idx = topAffiliations.findIndex(
        (a) => a.userId === currentUserAffiliation.userId
      );
      setCurrentUserRank(idx >= 0 ? idx + 1 : null);
    }
  }, [currentUserAffiliation, topAffiliations]);

  if (loading) {
    return (
      <section className="w-full py-20 bg-background" id="leaderboard">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-6">
              {t('leaderboard.badge', 'AFFILIATE LEADERBOARD')}
            </Badge>
            <div className="h-12 bg-muted rounded-lg w-96 mx-auto mb-6 animate-pulse" />
            <div className="h-6 bg-muted rounded w-80 mx-auto animate-pulse" />
          </div>
          <LeaderboardSkeleton />
        </div>
      </section>
    );
  }

  return (
    <section className="w-full py-20 bg-background" id="leaderboard">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-6">
            {t('leaderboard.badge', 'AFFILIATE LEADERBOARD')}
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            {t('leaderboard.title', 'Affiliate Leaderboard')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('leaderboard.subtitle', 'Top referral performers in our community')}
          </p>
        </div>

        {/* Leaderboard Table */}
        {topAffiliations.length === 0 ? (
          <Card className="max-w-md mx-auto">
            <CardContent className="text-center py-16">
              <div className="w-20 h-20 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                {t('leaderboard.empty', 'No referrals yet')}
              </h3>
              <p className="text-muted-foreground">
                Be the first to start referring and climb to the top of our leaderboard!
              </p>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Rank</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Referrals</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topAffiliations.map((affiliation, idx) => (
                    <LeaderboardRow
                      key={affiliation.userId}
                      affiliation={affiliation}
                      rank={idx + 1}
                      isCurrentUser={affiliation.userId === currentUserId}
                    />
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}

        {/* Show current user if they're not in top N */}
        {currentUserAffiliation && 
         currentUserRank && 
         currentUserRank > topN && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12"
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-foreground mb-2">Your Position</h3>
              <p className="text-muted-foreground">See how you rank among all affiliates</p>
            </div>
            <Card className="max-w-2xl mx-auto">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Rank</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Referrals</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <LeaderboardRow
                      affiliation={currentUserAffiliation}
                      rank={currentUserRank}
                      isCurrentUser={true}
                    />
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Leaderboard;
