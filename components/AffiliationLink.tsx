import { getCurrentSupabaseUser } from "@/app/lib/session";
import Link from "next/link";
import { useEffect, useState } from "react";

// TODO: move to config file
const _Config = {
  BASE_URL: "http://localhost:3000",
};

export default function AffiliationLink() {
  const [link, setLink] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const currentUser = await getCurrentSupabaseUser();
      if (!currentUser) return;
      setLink(`${_Config.BASE_URL}/affiliate?affiliateId=${currentUser.id}`);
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
