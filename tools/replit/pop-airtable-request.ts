// How the forms, the reps lookup and the other campaign routes reach Airtable: Replit's Airtable
// connection first, then the AIRTABLE_API_KEY secret if that connection has no access or has dropped.
// This is the function popPledgeAirtableRequest in Replit's server/routes.ts. Change it here first,
// then replace the whole function there with everything below this comment.

async function popPledgeAirtableRequest(
  endpoint: string,
  init: {
    method: string;
    headers?: Record<string, string>;
    body?: string;
  },
): Promise<Response> {
  const logFailure = async (response: Response, method: string) => {
    try {
      const payload = (await response.clone().json()) as {
        error?: { type?: unknown; message?: unknown } | string;
      };
      const error =
        typeof payload.error === "object" && payload.error !== null
          ? payload.error
          : undefined;
      const type =
        typeof error?.type === "string" ? error.type : "UNKNOWN_AIRTABLE_ERROR";
      const message =
        typeof error?.message === "string"
          ? error.message
          : typeof payload.error === "string"
            ? payload.error
            : "Airtable returned no error message.";
      console.error(
        `Airtable ${method} failed (HTTP ${response.status}): type=${type}; message=${message}`,
      );
    } catch {
      console.error(
        `Airtable ${method} failed (HTTP ${response.status}): type=UNPARSEABLE_ERROR; message=Response body was not valid JSON.`,
      );
    }
  };

  let connectorResponse: Response | undefined;
  try {
    connectorResponse = await new ReplitConnectors().proxy(
      "airtable",
      endpoint,
      init,
    );
  } catch (error) {
    console.warn("POP pledge Airtable connector request failed.");
  }

  // Replit answers HTTP 400 "Connection is disconnected" when the Airtable login has dropped.
  // Nothing was saved in that case, so it is safe to send the same request again with the API key.
  const disconnected =
    connectorResponse?.status === 400 &&
    /connection is disconnected|reconnect this connection/i.test(
      await connectorResponse.clone().text().catch(() => ""),
    );
  if (
    connectorResponse &&
    !disconnected &&
    ![401, 403, 404].includes(connectorResponse.status)
  ) {
    if (!connectorResponse.ok) await logFailure(connectorResponse, init.method);
    return connectorResponse;
  }
  if (connectorResponse) {
    await logFailure(connectorResponse, init.method);
    console.warn(
      `POP pledge Airtable connector cannot access the target (HTTP ${connectorResponse.status}).`,
    );
  }

  const apiKey = process.env.AIRTABLE_API_KEY;
  if (!apiKey) {
    if (connectorResponse) return connectorResponse;
    throw new Error("Airtable is not configured.");
  }

  const headers = {
    ...init.headers,
    Authorization: `Bearer ${apiKey}`,
  };
  const apiUrl = endpoint.startsWith("https://")
    ? endpoint
    : `https://api.airtable.com${endpoint}`;
  const response = await fetch(apiUrl, {
    ...init,
    headers,
  });
  if (!response.ok) await logFailure(response, init.method);
  return response;
}
