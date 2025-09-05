import {
  Affiliation,
  fetchTopAffiliations,
  fetchUserAffiliation,
  fetchUserAffiliationRank,
} from "@/app/actions";
import React, { useEffect, useState } from "react";

type LeaderboardProps = {
  currentUserId?: string;
  topN?: number;
};

export const Leaderboard: React.FC<LeaderboardProps> = ({
  currentUserId,
  topN = 10,
}) => {
  const [topAffiliations, setTopAffiliations] = useState<Affiliation[]>([]);
  const [currentUserAffiliation, setCurrentUserAffiliation] =
    useState<Affiliation | null>(null);
  const [currentUserRank, setCurrentUserRank] = useState<number | null>(null);

  useEffect(() => {
    fetchTopAffiliations(topN).then(
      (result) => result.success && setTopAffiliations(result.data)
    );
    if (currentUserId) {
      fetchUserAffiliation(currentUserId).then(
        (result) => result.success && setCurrentUserAffiliation(result.data)
      );
    }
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

  return (
    <div>
      <h2>Leaderboard</h2>
      <ol>
        {topAffiliations.map((aff, idx) => (
          <li
            key={aff.userId}
            style={{
              fontWeight: aff.userId === currentUserId ? "bold" : "normal",
            }}
          >
            {idx + 1}. {aff.username} — {aff.invites} invites
          </li>
        ))}
      </ol>
      {currentUserAffiliation && currentUserRank && currentUserRank > topN && (
        <div
          style={{ marginTop: 16, borderTop: "1px solid #ccc", paddingTop: 8 }}
        >
          <span>
            {currentUserRank}. {currentUserAffiliation.username} —{" "}
            {currentUserAffiliation.invites} invites (You)
          </span>
        </div>
      )}
    </div>
  );
};

export default Leaderboard;
