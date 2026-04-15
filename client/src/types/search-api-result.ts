type ValidUrl = `http://${string}` | `https://${string}`;

// Search result type
export type SearchResultItemType = {
  title: string;
  link: ValidUrl;
  description: string;
  site: string;
};

export type SearchResultType = SearchResultItemType[];

// Search result for AI type
export type AISearchResultItemType = {
  title: string;
  url: ValidUrl;
  displayUrl: string;
  snippet: string;
  position: number;
  date: string;
  domain: string;
  attributes: string;
  rating: string;
};

export type AISearchResultType = {
  query: string;
  searchResults: {
    results: AISearchResultItemType[];
    query: string;
  };
};
