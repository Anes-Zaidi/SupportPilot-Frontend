export type FacebookPageSelectionRequest = {
  business_id: string;
  copilot_id: string;
  page_id: string;
  retrival_key: string;
  page_name: string;
  user_id: string;
  page_picture?: string;
};

export type FacebookPageUnsubscribeRequest = {
  business_id: string;
  page_id: string;
  user_id: string;
};

export type FacebookPageData = {
  id: string;
  name: string;
  picture?: string;
  access_token: string;
};

export type FacebookPageMetadata = {
  id: string;
  name: string;
  picture?: string;
};

export type FacebookPagesResponse = {
  success: boolean;
  data?: FacebookPageMetadata[];
  message?: string;
  error?: string;
};
