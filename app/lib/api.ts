import axios from "axios";
import {
    Product,
    ProductFormData,
    CreateProductWithVariantsRequest,
    CreateProductVariantRequest,
    ProductVariantFormData,
    DeleteProductVariantRequest,
    DeleteProductRequest,
    UpdateProductVariantRequest,
} from "./types/products.types";
import { FacebookPage } from "./types/types";
import { ApiResult, ApiResponseType } from "./api/response";
import {
    AgentConfig,
    KnowledgeBaseConfig,
    SheetValidationResponse,
} from "./types/businessConfig.types";
import { CreateBusinessRequest } from "./types/business.types";
import type { Tables } from "./database.types";
import { PublicSupabaseClient } from "./supabase";
import { FacebookPageMetadata } from "./types/facebook.types";
import { InstagramAccountMetadata } from "./types/instagram.types";
import { CopilotCard } from "../(pages)/dashboard/[b_id]/copilots/components";

export type Business = Tables<"business">;

const ai_services_api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_AI_API_URL,
    withCredentials: true,
});

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    withCredentials: true,
});

// Business Management API
export const createBusiness = async (
    data: CreateBusinessRequest,
): Promise<ApiResponseType<Business | null>> => {
    try {
        const response = await api.post<ApiResponseType<Business>>(
            "/api/business/create",
            data,
        );

        if (response.data && response.data) {
            return {
                success: true,
                data: response.data.data,
            };
        }
        return {
            success: false,
        };
    } catch (error: any) {
        return {
            success: false,
            error: error.response?.data?.error || "Failed to create business",
            data: null,
        };
    }
};

export const getUserBusinesses = async (
    userId: string,
): Promise<ApiResponseType<Business[]>> => {
    try {
        const businesses = await PublicSupabaseClient.from("business")
            .select("*")
            .eq("author_id", userId);
        if (businesses.data) {
            return {
                success: true,
                data: businesses.data,
            };
        }
        return {
            success: false,
            error: "Failed to fetch businesses",
            data: [],
            message: "Failed to fetch businesses",
        };
    } catch (error: any) {
        return {
            success: false,
            error: "Failed to fetch businesses",
            data: [],
            message: "Failed to fetch businesses",
        };
    }
};

export const getBusinessById = async (
    businessId: string,
): Promise<ApiResponseType<Business>> => {
    try {
        const business = await PublicSupabaseClient.from("business")
            .select("*")
            .eq("id", businessId)
            .single();
        if (business.data) {
            return {
                success: true,
                data: business.data,
            };
        }
        return {
            success: false,
            error: "Failed to fetch business",
            message: "Failed to fetch business",
        };
    } catch (error: any) {
        return {
            success: false,
            error: "Failed to fetch business",
            message: "Failed to fetch business",
        };
    }
};

// Facebook Integration API
export const fetchPages = async (
    key: string,
    type: string,
): Promise<{
    pages: Record<string, any>[] | null;
    retrival_key: string | null;
    error: string | null;
}> => {
    try {
        let response;
        if (type === "facebook") {
            response = await api.get<
                ApiResponseType<{
                    pagesMetadata: FacebookPageMetadata[];
                    pageRetrievalKey: string;
                }>
            >(`/api/channels/facebook/pages/${key}`);
        }
        if (type === "instagram") {
            response = await api.get<
                ApiResponseType<{
                    accountsMetadata: InstagramAccountMetadata[];
                    accountRetrievalKey: string;
                }>
            >(`/api/channels/instagram/accounts/${key}`);
        }
        if (response && response.data.success && response.data.data) {
            if (type === "instagram") {
                const instagramData = response.data.data as {
                    accountsMetadata: InstagramAccountMetadata[];
                    accountRetrievalKey: string;
                };
                console.log(
                    "Instagram Accounts: ",
                    instagramData.accountsMetadata,
                );
                return {
                    pages: instagramData.accountsMetadata,
                    retrival_key: instagramData.accountRetrievalKey,
                    error: response?.data.error || null,
                };
            } else {
                const facebookData = response.data.data as {
                    pagesMetadata: FacebookPageMetadata[];
                    pageRetrievalKey: string;
                };
                console.log("Facebook Pages: ", facebookData.pagesMetadata);
                return {
                    pages: facebookData.pagesMetadata,
                    retrival_key: facebookData.pageRetrievalKey,
                    error: response?.data.error || null,
                };
            }
        }
        return {
            pages: null,
            retrival_key: null,
            error: response?.data.error || "Failed to fetch pages",
        };
    } catch (error: any) {
        console.error("Error: ", error);
        return {
            pages: null,
            retrival_key: null,
            error: error.response?.data?.error || "Failed to fetch pages",
        };
    }
};

export const connectPageToBusiness = async (
    page: FacebookPage,
    business_id: string,
    retrival_key: string,
    user_id: string,
    setError: (error: string) => void,
) => {
    const response = await api.post(`/api/channels/facebook/connect-page`, {
        page_id: page.id,
        retrival_key: retrival_key,
        page_name: page.name,
        user_id: user_id,
        business_id: business_id,
        page_picture: page.picture,
    });

    if (response.status === 404) {
        setError("Failed to connect page, Try again");
        return false;
    }

    if (response.status === 401) {
        setError("Unauthorized");
        return false;
    }

    if (response.status === 400) {
        setError("Facebook page already connected");
        return false;
    }

    if (!response.data.success) {
        const errorData = response.data.error;
        throw new Error(errorData.error || "Failed to connect page");
    }

    return response.data.success;
};

export const connectInstagramAccountToBusiness = async (
    account: any,
    business_id: string,
    retrival_key: string,
    user_id: string,
    setError: (error: string) => void,
) => {
    const response = await api.post(`/api/channels/instagram/connect-account`, {
        account_id: account.id,
        retrival_key: retrival_key,
        account_name: account.name,
        user_id: user_id,
        business_id: business_id,
        account_picture: account.picture,
    });

    if (response.status === 404) {
        setError("Failed to connect Instagram account, Try again");
        return false;
    }

    if (response.status === 401) {
        setError("Unauthorized");
        return false;
    }

    if (response.status === 400) {
        setError("Instagram account already connected");
        return false;
    }

    if (!response.data.success) {
        const errorData = response.data.error;
        throw new Error(
            errorData.error || "Failed to connect Instagram account",
        );
    }

    return response.data.success;
};

export const connectFacebookPage = async (
    businessId: string,
    pageId: string,
): Promise<ApiResponseType<Business>> => {
    try {
        const response = await api.post<ApiResponseType<Business>>(
            `/api/channels/facebook/connect`,
            {
                business_id: businessId,
                page_id: pageId,
            },
        );
        if (response.data.success && response.data.data) {
            return {
                success: true,
                data: response.data.data,
            };
        }
        return {
            success: false,
            error: response.data.error || "Failed to connect Facebook page",
        };
    } catch (error: any) {
        return {
            success: false,
            error:
                error.response?.data?.error ||
                "Failed to connect Facebook page",
        };
    }
};

export const disconnectFacebookPage = async (
    businessId: string,
    pageId: string,
    user_id: string,
): Promise<ApiResponseType<Business>> => {
    try {
        const response = await api.delete<ApiResponseType<Business>>(
            `/api/channels/facebook/delete-page`,
            {
                data: {
                    business_id: businessId,
                    page_id: pageId,
                    user_id: user_id,
                },
            },
        );
        if (response.data.success && response.data.data) {
            return {
                success: true,
                data: response.data.data,
            };
        }
        return {
            success: false,
            error: response.data.error || "Failed to disconnect Facebook page",
        };
    } catch (error: any) {
        return {
            success: false,
            error:
                error.response?.data?.error ||
                "Failed to disconnect Facebook page",
        };
    }
};

export const saveKnowledgebaseText = async (
    businessId: string,
    config: KnowledgeBaseConfig,
): Promise<ApiResponseType<Business>> => {
    try {
        const response = await api.put<ApiResponseType<Business>>(
            `/api/business/update`,
            {
                business_id: businessId,
                config: config,
            },
        );
        if (response.data.success && response.data.data) {
            return {
                success: true,
                data: response.data.data,
            };
        }
        return {
            success: false,
            error: response.data.error || "Failed to save agent configuration",
        };
    } catch (error: any) {
        return {
            success: false,
            error:
                error.response?.data?.error ||
                "Failed to save agent configuration",
        };
    }
};

export const saveCopilotConfig = async (
    businessId: string,
    config: AgentConfig,
): Promise<ApiResponseType<Business>> => {
    try {
        const response = await api.put<ApiResponseType<Business>>(
            `/api/business/agent/update_config`,
            {
                business_id: businessId,
                config: config,
            },
        );
        if (response.data.success && response.data.data) {
            return {
                success: true,
                data: response.data.data,
            };
        }
        return {
            success: false,
            error: response.data.error || "Failed to save agent configuration",
        };
    } catch (error: any) {
        return {
            success: false,
            error:
                error.response?.data?.error ||
                "Failed to save agent configuration",
        };
    }
};

export const getCopilotConfig = async (
    copilotId: string,
): Promise<ApiResponseType<AgentConfig>> => {
    try {
        // Get copilot config from database

        const { data: agentConfig, error: configError } =
            await PublicSupabaseClient.from("copilot_config")
                .select("*")
                .eq("id", parseInt(copilotId))
                .maybeSingle();

        if (configError) {
            console.error("Failed to fetch copilot config:", configError);
            return {
                success: false,
                error: "Failed to get copilot configuration",
            };
        }

        // Construct the AgentConfig structure for copilot settings
        const config: AgentConfig = {
            personality: agentConfig?.personalities || [],
            rules: agentConfig?.rules || [],
            copilotName: agentConfig?.name || "",
            taskDescription: agentConfig?.task_description || "",
            languagePreference: agentConfig?.language_preference || "auto",
            useEmojis: agentConfig?.use_emojis ?? true,
            isActive: agentConfig?.is_active ?? true,
        };

        return {
            success: true,
            data: config,
        };
    } catch (error: any) {
        console.error("Unexpected error in getCopilotConfig:", error);
        return {
            success: false,
            error: error.message || "Failed to get copilot configuration",
        };
    }
};

export const getKnowledgeBaseConfig = async (
    copilotId: string,
): Promise<ApiResponseType<KnowledgeBaseConfig>> => {
    try {
        // Get business details from database
        const { data: businessDetails, error: businessError } =
            await PublicSupabaseClient.from("business_details")
                .select("*")
                .eq("copilot_id", copilotId)
                .single();

        if (businessError) {
            console.error("Failed to fetch business details:", businessError);
            return {
                success: false,
                error: "Failed to get business details",
            };
        }

        // Parse work hours if they exist
        let workHours = [];
        if (businessDetails?.work_hours) {
            try {
                workHours = JSON.parse(businessDetails.work_hours);
            } catch (e) {
                console.warn("Failed to parse work hours:", e);
                workHours = [];
            }
        }

        const config: KnowledgeBaseConfig = {
            businessDetails: {
                name: businessDetails?.name || "",
                identity: businessDetails?.identity || "",
                phone: businessDetails?.phone_number || "",
                email: businessDetails?.email || "",
                workHours: workHours,
                isOnlineOnly: businessDetails?.is_online_only || false,
            },
            businessPolicies: businessDetails?.policies || {},
            faqs: businessDetails?.faq || [],
        };

        return {
            success: true,
            data: config,
        };
    } catch (error: any) {
        console.error("Unexpected error in getKnowledgeBaseConfig:", error);
        return {
            success: false,
            error:
                error.message || "Failed to get knowledge base configuration",
        };
    }
};
