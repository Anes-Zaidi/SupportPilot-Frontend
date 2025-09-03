export type SubscribeToFbResponse = {
  success: boolean;
  error_message?: string | null;
};

const FB_GRAPH_VERSION = "v23.0";

export async function subscribeToFacebook(pageId: string, accessToken: string): Promise<SubscribeToFbResponse> {
  const url = `https://graph.facebook.com/${FB_GRAPH_VERSION}/${pageId}/subscribed_apps`;
  const params = new URLSearchParams({
    access_token: accessToken,
    subscribed_fields: "messages,messaging_postbacks",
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

export async function unsubscribeFromFacebook(pageId: string, accessToken: string): Promise<SubscribeToFbResponse> {
  const url = `https://graph.facebook.com/${FB_GRAPH_VERSION}/${pageId}/subscribed_apps`;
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


