interface ShopifyConnectionTest {
  store_url: string;
  access_token: string;
  api_version?: string;
}

interface ShopifyShopInfo {
  name: string;
  url: string;
  currencyCode: string;
  email: string;
  plan?: {
    displayName: string;
  };
}

export async function testShopifyConnection(
  config: ShopifyConnectionTest
): Promise<{ valid: boolean; shop_info?: ShopifyShopInfo; error?: string }> {
  try {
    const { store_url, access_token, api_version = '2025-07' } = config;
    
    // Clean store URL
    const cleanStoreUrl = store_url.replace(/^https?:\/\//, '').replace(/\/$/, '');
    
    // GraphQL query to get shop info
    const query = `
      query {
        shop {
          name
          url
          currencyCode
          email
          plan {
            displayName
          }
        }
      }
    `;

    const response = await fetch(
      `https://${cleanStoreUrl}/admin/api/${api_version}/graphql.json`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Access-Token': access_token,
        },
        body: JSON.stringify({ query }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      return {
        valid: false,
        error: `HTTP ${response.status}: ${errorText}`,
      };
    }

    const data = await response.json();

    if (data.errors) {
      return {
        valid: false,
        error: data.errors.map((e: any) => e.message).join(', '),
      };
    }

    return {
      valid: true,
      shop_info: data.data.shop,
    };
  } catch (error) {
    return {
      valid: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

export async function getShopifyProducts(
  store_url: string,
  access_token: string,
  api_version: string = '2025-07',
  limit: number = 10
) {
  try {
    const cleanStoreUrl = store_url.replace(/^https?:\/\//, '').replace(/\/$/, '');
    
    const query = `
      query getProducts($first: Int!) {
        products(first: $first) {
          edges {
            node {
              id
              title
              handle
              featuredImage {
                url
                altText
              }
              variants(first: 1) {
                edges {
                  node {
                    price
                    inventoryQuantity
                  }
                }
              }
              totalInventory
            }
          }
        }
      }
    `;

    const response = await fetch(
      `https://${cleanStoreUrl}/admin/api/${api_version}/graphql.json`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Access-Token': access_token,
        },
        body: JSON.stringify({
          query,
          variables: { first: limit },
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();

    if (data.errors) {
      throw new Error(data.errors.map((e: any) => e.message).join(', '));
    }

    // Transform the data to a simpler format
    const products = data.data.products.edges.map((edge: any) => {
      const product = edge.node;
      const variant = product.variants.edges[0]?.node;
      
      return {
        id: product.id,
        title: product.title,
        handle: product.handle,
        image: product.featuredImage?.url || null,
        price_range: {
          min: variant?.price || '0',
          max: variant?.price || '0',
          currency: 'USD', // You might want to get this from shop info
        },
        inventory: product.totalInventory || 0,
        variants: product.variants.edges.length,
      };
    });

    return { products };
  } catch (error) {
    throw new Error(`Failed to fetch products: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

