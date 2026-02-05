export type GitHubRepo = {
  id: number
  name: string
  full_name: string
  owner: { login: string; avatar_url: string; html_url: string }
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  forks_count: number
  open_issues_count: number
  watchers_count: number
  updated_at: string
}

const GITHUB_API_BASE = 'https://api.github.com'

type GitHubResponse<T> = {
  data: T
  nextPage: number | null
}

function parseLinkHeader(linkHeader: string | null): { next?: number } {
  if (!linkHeader) return {}
  
  const links: { next?: number } = {}
  const parts = linkHeader.split(',')
  
  for (const part of parts) {
    const match = part.match(/<[^>]*[?&]page=(\d+)[^>]*>;\s*rel="(\w+)"/)
    if (match) {
      const [, page, rel] = match
      if (rel === 'next') {
        links.next = parseInt(page, 10)
      }
    }
  }
  
  return links
}

export async function githubGet<T>(path: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(`${GITHUB_API_BASE}${path}`, {
    method: 'GET',
    headers: {
      Accept: 'application/vnd.github+json',
    },
    signal,
  })

  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`GitHub API error (${res.status}): ${text || res.statusText}`)
  }

  return (await res.json()) as T
}

async function githubGetPaginated<T>(path: string, signal?: AbortSignal): Promise<GitHubResponse<T>> {
  const res = await fetch(`${GITHUB_API_BASE}${path}`, {
    method: 'GET',
    headers: {
      Accept: 'application/vnd.github+json',
    },
    signal,
  })

  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`GitHub API error (${res.status}): ${text || res.statusText}`)
  }

  const linkHeader = res.headers.get('Link')
  const { next } = parseLinkHeader(linkHeader)

  return {
    data: (await res.json()) as T,
    nextPage: next ?? null,
  }
}

export async function listOrgRepos(org: string, signal?: AbortSignal): Promise<GitHubRepo[]> {
  const allRepos: GitHubRepo[] = []
  let page = 1
  const perPage = 100
  
  while (true) {
    const { data, nextPage } = await githubGetPaginated<GitHubRepo[]>(
      `/orgs/${org}/repos?per_page=${perPage}&sort=updated&page=${page}`,
      signal
    )
    
    allRepos.push(...data)
    
    if (!nextPage || data.length < perPage) {
      break
    }
    
    page = nextPage
  }
  
  return allRepos
}

export async function getRepo(owner: string, repo: string, signal?: AbortSignal): Promise<GitHubRepo> {
  return githubGet<GitHubRepo>(`/repos/${owner}/${repo}`, signal)
}
