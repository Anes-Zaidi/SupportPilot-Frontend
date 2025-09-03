export type InstagramAccountSelectionRequest = {
  business_id: string;
  account_id: string;
  retrival_key: string;
  account_name: string;
  user_id: string;
  account_picture?: string;
};

export type InstagramAccountUnsubscribeRequest = {
  business_id: string;
  account_id: string;
  user_id: string;
};

export type InstagramAccountData = {
  id: string;
  name: string;
  picture?: string;
  access_token: string;
};

export type InstagramAccountMetadata = {
  id: string;
  name: string;
  picture?: string;
};

export type InstagramAccountsResponse = {
  success: boolean;
  data?: InstagramAccountMetadata[];
  message?: string;
  error?: string;
};


export type InstagramPageMetadata = {
  id: string;
  name: string;
  picture?: string;
};

export type InstagramPageData = {
  id: string;
  name: string;
};