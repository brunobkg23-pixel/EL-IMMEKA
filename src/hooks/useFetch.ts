/**
 * Custom Hook : useFetch - wrapper autour de React Query pour requêtes simples
 */
import { useQuery, UseQueryResult } from '@tanstack/react-query'
import axios from 'axios'

/**
 * Hook générique pour fetcher des données avec React Query et gestion d'erreur
 * @param url Endpoint API
 * @param options Options React Query optionnelles
 */
export function useFetch<T>(
  url: string,
  options?: { enabled?: boolean; staleTime?: number },
): UseQueryResult<T, Error> {
  return useQuery({
    queryKey: [url],
    queryFn: async () => {
      const { data } = await axios.get<T>(url)
      return data
    },
    staleTime: options?.staleTime ?? 1000 * 60 * 5, // 5 min par défaut
    enabled: options?.enabled ?? true,
  })
}

export default useFetch
