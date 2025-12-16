"use server";

import type { Database } from "@/app/lib/database.types";
import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { getLogger } from "@/app/core";
import type {
  CopilotActionRow,
  ActionType,
  ActionInput,
  ActionExecutionPayload,
} from "./local_types";
import config from "@/app/core/config";

type ActionRow = Database["public"]["Tables"]["actions"]["Row"];
type ActionInsert = Database["public"]["Tables"]["actions"]["Insert"];
type ActionUpdate = Database["public"]["Tables"]["actions"]["Update"];

const logger = getLogger("ActionsAPI");

const mapActionRow = (row: ActionRow): CopilotActionRow => {
  const rawInputs = row.inputs as unknown;
  const inputs = Array.isArray(rawInputs) ? (rawInputs as ActionInput[]) : [];

  return {
    id: row.id,
    name: row.name,
    description: row.description,
    action_type: row.action_type,
    configuration: (row.configuration ?? {}) as Record<string, unknown>,
    inputs,
    created_at: row.created_at,
    state: row.state,
  };
};


export const encryptValue = async (value: string) => {
    try {
      const res = await fetch(`${config.BACKEND_URL}/api/v1/actions/encrypt`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-secret-key": config.SUPPORTPILOT_SECRET_KEY
        },
        body: JSON.stringify({ value })
      });
      const data = await res.json();
      if (data.success) return data.value;
      console.error("Encryption failed:", data.error);
      return value;
    } catch (err) {
      console.error("Encryption request failed", err);
      return value;
    }
  };

export  const decryptValue = async (value: string) => {
    try {
      const res = await fetch(`${config.BACKEND_URL}/api/v1/actions/decrypt`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-secret-key": config.SUPPORTPILOT_SECRET_KEY
        },
        body: JSON.stringify({ value })
      });
      const data = await res.json();
      if (data.success) return data.value;
      console.error("Decryption failed:", data.error);
      return null;
    } catch (err) {
      console.error("Decryption request failed", err);
      return null;
    }
  };

export async function getActions(
  copilotId: number
): Promise<CopilotActionRow[]> {
  if (!copilotId) {
    logger.warn("getActions called without copilotId");
    return [];
  }

  const { data, error } = await PrivateSupabaseClient.from("actions")
    .select("*")
    .eq("copilot_id", copilotId)
    .order("created_at", { ascending: false });

  if (error) {
    logger.error("Error fetching copilot actions", { copilotId, error });
    throw error;
  }

  return (data ?? []).map(mapActionRow);
}

export type CreateActionPayload = {
  workspaceId: number;
  copilotId: number;
  authorId?: string | null;
} & Pick<
  ActionInsert,
  "name" | "description" | "action_type" | "configuration" | "inputs"
>;

export async function createAction(
  payload: CreateActionPayload
): Promise<CopilotActionRow> {
  const { workspaceId, copilotId, authorId, ...rest } = payload;

  const insertPayload: ActionInsert = {
    ...rest,
    configuration: (rest.configuration ?? {}) as ActionInsert["configuration"],
    inputs: (rest.inputs ?? []) as ActionInsert["inputs"],
    workspace_id: workspaceId,
    copilot_id: copilotId,
    author_id: authorId ?? null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  const { data, error } = await PrivateSupabaseClient.from("actions")
    .insert(insertPayload)
    .select("*")
    .single();

  if (error || !data) {
    logger.error("Error creating copilot action", { payload, error });
    throw error ?? new Error("Failed to create action");
  }

  return mapActionRow(data as ActionRow);
}


export type UpdateActionPayload = Partial<
  Pick<
    ActionInsert,
    "name" | "description" | "action_type" | "configuration" | "inputs"
  >
> & {
    // We include these for security checks if needed in future, 
    // but primarily we just need the IDs to verify ownership if you add RLS logic here
    workspaceId?: number; 
    copilotId?: number;
};

export async function updateAction(
  actionId: number,
  payload: UpdateActionPayload
): Promise<CopilotActionRow> {
  // Extract strictly what we want to update to prevent overwriting metadata like IDs
  const { name, description, action_type, configuration, inputs } = payload;

  const updatePayload: ActionUpdate = {
    name,
    description,
    action_type,
    configuration: configuration as ActionUpdate["configuration"],
    inputs: inputs as ActionUpdate["inputs"],
    updated_at: new Date().toISOString(),
  };

  // Filter out undefined keys so we don't accidentally nullify fields
  Object.keys(updatePayload).forEach(key => 
    (updatePayload as any)[key] === undefined && delete (updatePayload as any)[key]
  );

  const { data, error } = await PrivateSupabaseClient.from("actions")
    .update(updatePayload)
    .eq("id", actionId)
    .select("*")
    .single();

  if (error || !data) {
    logger.error("Error updating copilot action", { actionId, payload, error });
    throw error ?? new Error("Failed to update action");
  }

  return mapActionRow(data as ActionRow);
}


export async function deleteAction(actionId: number): Promise<void> {
  const { error } = await PrivateSupabaseClient.from("actions")
    .delete()
    .eq("id", actionId);

  if (error) {
    logger.error("Error deleting copilot action", { actionId, error });
    throw error ?? new Error("Failed to delete action");
  }
}

/**
 * Execute an action for testing 
 */
export async function executeAction(
  payload: ActionExecutionPayload
): Promise<{ success: boolean; data?: any; error?: string }> {
  try {
    logger.info("Executing action", { actionId: payload.action_id });

    
    const secretKey = config.SUPPORTPILOT_SECRET_KEY;
    if (!secretKey) {
      logger.error("SUPPORTPILOT_SECRET_KEY not configured");
      return {
        success: false,
        error: "Server configuration error",
      };
    }

    const response = await fetch(
      `${config.BACKEND_URL}/api/v1/actions/test`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-secret-key": secretKey,
        },
        body: JSON.stringify({
          action_id: payload.action_id,
          action_type: payload.action_type,
          configuration: payload.configuration,
          test_inputs: payload.test_inputs || {},
        }),
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      logger.error("Action test failed", { result });
      return {
        success: false,
        error: result.error || "Action test failed",
      };
    }

    logger.info("Action tested successfully", { data: result.data });
    return {
      success: true,
      data: result.data,
    };
  } catch (error: any) {
    logger.error("Error executing action", { payload, error });
    return {
      success: false,
      error: error.message || "Failed to execute action",
    };
  }
}