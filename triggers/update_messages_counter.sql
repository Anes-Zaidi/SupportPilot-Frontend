-- SQL Trigger to automatically increment messages_number in copilot_analytics 
-- and messages in workspace_usage when a new query is added to query_metrics

-- Drop existing triggers if they exist (to avoid conflicts)
DROP TRIGGER IF EXISTS trigger_increment_copilot_message_count ON query_metrics;
DROP TRIGGER IF EXISTS trigger_handle_copilot_message_count_updates ON query_metrics;
DROP TRIGGER IF EXISTS trigger_decrement_copilot_message_count ON query_metrics;

-- Drop existing functions if they exist (to avoid conflicts)
DROP FUNCTION IF EXISTS increment_copilot_message_count();
DROP FUNCTION IF EXISTS handle_copilot_message_count_updates();
DROP FUNCTION IF EXISTS decrement_copilot_message_count();

-- Function to handle the trigger logic for both copilot_analytics and workspace_usage
CREATE OR REPLACE FUNCTION increment_copilot_message_count()
RETURNS TRIGGER AS $$
BEGIN
    -- Update copilot_analytics if copilot_id is not null
    IF NEW.copilot_id IS NOT NULL THEN
        -- Try to update existing record
        UPDATE copilot_analytics 
        SET messages_number = messages_number + 1
        WHERE copilot_id = NEW.copilot_id;

        -- If no record was updated, insert a new one
        IF NOT FOUND THEN
            INSERT INTO copilot_analytics (copilot_id, messages_number, business_id)
            VALUES (NEW.copilot_id, 1, NEW.business_id);
        END IF;
    END IF;
    
    -- Update workspace_usage if business_id is not null
    IF NEW.business_id IS NOT NULL THEN
        UPDATE workspace_usage
        SET messages = messages + 1
        WHERE id = NEW.business_id;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create the trigger
CREATE TRIGGER trigger_increment_copilot_message_count
    AFTER INSERT ON query_metrics
    FOR EACH ROW
    EXECUTE FUNCTION increment_copilot_message_count();

-- Function to handle updates (in case copilot_id or business_id changes)
CREATE OR REPLACE FUNCTION handle_copilot_message_count_updates()
RETURNS TRIGGER AS $$
BEGIN
    -- Handle the old copilot_id (if it changed and wasn't null)
    IF OLD.copilot_id IS NOT NULL AND OLD.copilot_id != NEW.copilot_id THEN
        UPDATE copilot_analytics 
        SET messages_number = GREATEST(messages_number - 1, 0)
        WHERE copilot_id = OLD.copilot_id;
    END IF;
    
    -- Handle the new copilot_id (if it changed and is not null)
    IF NEW.copilot_id IS NOT NULL AND OLD.copilot_id != NEW.copilot_id THEN
        UPDATE copilot_analytics 
        SET messages_number = messages_number + 1
        WHERE copilot_id = NEW.copilot_id;
        
        -- If no record was updated, insert a new one
        IF NOT FOUND THEN
            INSERT INTO copilot_analytics (copilot_id, messages_number, business_id)
            VALUES (NEW.copilot_id, 1, NEW.business_id);
        END IF;
    END IF;
    
    -- Handle the old business_id (if it changed and wasn't null)
    IF OLD.business_id IS NOT NULL AND OLD.business_id != NEW.business_id THEN
        UPDATE workspace_usage 
        SET messages = GREATEST(messages - 1, 0)
        WHERE id = OLD.business_id;
    END IF;
    
    -- Handle the new business_id (if it changed and is not null)
    IF NEW.business_id IS NOT NULL AND OLD.business_id != NEW.business_id THEN
        UPDATE workspace_usage 
        SET messages = messages + 1
        WHERE id = NEW.business_id;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create the update trigger
CREATE TRIGGER trigger_handle_copilot_message_count_updates
    AFTER UPDATE ON query_metrics
    FOR EACH ROW
    EXECUTE FUNCTION handle_copilot_message_count_updates();

-- Function to handle deletes (to decrement count)
CREATE OR REPLACE FUNCTION decrement_copilot_message_count()
RETURNS TRIGGER AS $$
BEGIN
    -- Decrement copilot_analytics if copilot_id is not null
    IF OLD.copilot_id IS NOT NULL THEN
        UPDATE copilot_analytics 
        SET messages_number = GREATEST(messages_number - 1, 0)
        WHERE copilot_id = OLD.copilot_id;
    END IF;
    
    -- Decrement workspace_usage if business_id is not null
    IF OLD.business_id IS NOT NULL THEN
        UPDATE workspace_usage 
        SET messages = GREATEST(messages - 1, 0)
        WHERE id = OLD.business_id;
    END IF;
    
    RETURN OLD;
END;
$$ LANGUAGE plpgsql;

-- Create the delete trigger
CREATE TRIGGER trigger_decrement_copilot_message_count
    AFTER DELETE ON query_metrics
    FOR EACH ROW
    EXECUTE FUNCTION decrement_copilot_message_count();

-- Add comments for documentation
COMMENT ON FUNCTION increment_copilot_message_count() IS 'Increments messages_number in copilot_analytics and messages in workspace_usage when a new query is inserted into query_metrics';
COMMENT ON FUNCTION handle_copilot_message_count_updates() IS 'Handles message count updates when copilot_id or business_id changes in query_metrics';
COMMENT ON FUNCTION decrement_copilot_message_count() IS 'Decrements messages_number in copilot_analytics and messages in workspace_usage when a query is deleted from query_metrics';

COMMENT ON TRIGGER trigger_increment_copilot_message_count ON query_metrics IS 'Trigger that fires after inserting a new query to increment both analytics and workspace usage counts';
COMMENT ON TRIGGER trigger_handle_copilot_message_count_updates ON query_metrics IS 'Trigger that handles message count when copilot_id or business_id changes';
COMMENT ON TRIGGER trigger_decrement_copilot_message_count ON query_metrics IS 'Trigger that decrements message count in both tables when a query is deleted';
