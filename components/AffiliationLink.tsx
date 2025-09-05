import { getCurrentSupabaseUser } from "@/app/lib/session";
import Link from "next/link";
import { useEffect, useState } from "react";
import config from "@/app/core/config";

export default function AffiliationLink() {
  const [link, setLink] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const currentUser = await getCurrentSupabaseUser();
      if (!currentUser) return;
      setLink(`${config.CLIENT_URL}/affiliate?affiliateId=${currentUser.id}`);
    })();
  }, []);

  return (
    link && (
      <center>
        here is your affiliation link: <Link href={link}>{link}</Link>
      </center>
    )
  );
}
