import { QueryClient } from '@tanstack/react-query'
import { HTTPError, TimeoutError } from 'ky'
import { meQueryKey } from './hooks/use-me-query'
import { favoritesQueryKey } from './hooks/use-favorites'
import { ratingsQueryKey } from './hooks/use-member-ratings'
import { useAuthStore } from './stores/auth-store'

const ONE_MINUTE = 60 * 1000
export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: ONE_MINUTE,
        retry: (failureCount, error) => {
          if (error instanceof HTTPError) {
            const status = error.response.status

            if (status === 401 || status === 403 || status === 404 || status === 429) {
              return false
            }

            if (status >= 500) {
              return failureCount < 2
            }

            return false
          }

          if (error instanceof TimeoutError) {
            return failureCount < 2
          }

          if (error instanceof TypeError) {
            return failureCount < 2
          }

          return failureCount < 1
        },
      },
    },
  })
}

export function subscribeToAuthChanges(queryClient: QueryClient) {
  return useAuthStore.subscribe((state, previousState) => {
    if (state.accessToken !== previousState.accessToken) {
      queryClient.removeQueries({ queryKey: meQueryKey, exact: true })
      queryClient.removeQueries({ queryKey: favoritesQueryKey })
      queryClient.removeQueries({ queryKey: ratingsQueryKey })
    }
  })
}
