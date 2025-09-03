export type SubscribeToInstagramResponse = {
  success: boolean;
  error_message?: string | null;
};

const FB_GRAPH_VERSION = "v23.0";

export async function subscribeToInstagram(accountId: string, accessToken: string): Promise<SubscribeToInstagramResponse> {
  const url = `https://graph.facebook.com/${FB_GRAPH_VERSION}/${accountId}/subscribed_apps`;
  const params = new URLSearchParams({
    access_token: accessToken,
    subscribed_fields: "messages", // IMPORTANT: check the subcribed fields in the webhook configuration, they must match the fields you want to subscribe to here.
  });
  try {
    const res = await fetch(`${url}?${params.toString()}`, { method: "POST" });
    const data = await res.json();
    if (data?.error) {
      return { success: false, error_message: data.error?.message };
    }
    return { success: !!data?.success, error_message: null };
  } catch (e: any) {
    return { success: false, error_message: e?.message || String(e) };
  }
}

export async function unsubscribeFromInstagram(accountId: string, accessToken: string): Promise<SubscribeToInstagramResponse> {
  const url = `https://graph.facebook.com/${FB_GRAPH_VERSION}/${accountId}/subscribed_apps`;
  const params = new URLSearchParams({ access_token: accessToken });
  try {
    const res = await fetch(`${url}?${params.toString()}`, { method: "DELETE" });
    const data = await res.json();
    if (data?.error) {
      return { success: false, error_message: data.error?.message };
    }
    return { success: !!data?.success, error_message: null };
  } catch (e: any) {
    return { success: false, error_message: e?.message || String(e) };
  }
}
