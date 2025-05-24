import { APIRequestContext } from '@playwright/test';

/**
 * Helper function to send GraphQL requests using Playwright API context
 * @param apiContext - The Playwright API request context
 * @param query - GraphQL query or mutation string
 * @param variables - Variables for the GraphQL operation
 * @param headers - Optional additional headers
 */
export async function sendGraphQLRequest(
  apiContext: APIRequestContext,
  query: string,
  variables?: Record<string, any>,
  headers?: Record<string, string>
) {
  const response = await apiContext.post(process.env.BASE_API_URL + '/graphql', {
    headers: {
      'Content-Type': 'application/json',
      'Accept': '*/*',
      'origin': `${process.env.BASE_URL}`,
      'referer': `${process.env.BASE_URL}/`,
      ...headers,
    },
    data: {
      query,
      variables,
    }
  });

  return await response.json();
}

/**
 * Create a new client using GraphQL mutation
 * @param apiContext - The Playwright API request context
 * @param clientData - Client data to create
 * @param authToken - Optional authentication token
 */
export async function createClient(
  apiContext: APIRequestContext,
  clientData: {
    firstName: string;
    lastName: string;
    type: string;
    bio: string;
  },
  authToken?: string
) {
  const mutation = `
    mutation CreateClient($input: CreateClientInput!) {
      createClient(input: $input) {
        ...Client_CommonFields
      }
    }

    fragment Client_CommonFields on Client {
      id
      firstName
      lastName
      bio
      overview
      type
      caseTimelineStatus
      summaryByConditionStatus
      isCleaning
      viewerCanArchive
      viewerCanDelete
      viewerCanGenerateTimeline
      viewerCanShare
      viewerCanUnarchive
      viewerCanUpdate
      viewerCanUploadFiles
      metadata {
        key
        value
      }
      creator {
        id
        firstName
        lastName
        email
        avatarUrl
        phone
        role
        createdAt
        updatedAt
      }
      assignee {
        id
        firstName
        lastName
        email
        avatarUrl
        phone
        role
        createdAt
        updatedAt
      }
      createdAt
      updatedAt
    }
  `;

  const variables = {
    input: clientData
  };

  const headers = authToken ? { 'Authorization': `Bearer ${authToken}` } : undefined;

  return sendGraphQLRequest(apiContext, mutation, variables, headers);
}

/**
 * Delete a client using GraphQL mutation
 * @param apiContext - The Playwright API request context
 * @param clientId - ID of the client to delete
 * @param authToken - Optional authentication token
 */
export async function archiveClient(
  apiContext: APIRequestContext,
  clientId: string,
  authToken?: string
) {
  const mutation = `
    mutation DeleteClient($id: ID!) {
      deleteClient(id: $id)
    }
  `;

  const variables = {
    id: clientId
  };

  const headers = authToken ? { 'Authorization': `Bearer ${authToken}` } : undefined;

  return sendGraphQLRequest(apiContext, mutation, variables, headers);
}
