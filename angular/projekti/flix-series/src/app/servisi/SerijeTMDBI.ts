export interface SerijeTMDBI {
  page: Number;
  results: Array<SerijaTMDBI>;
  total_pages: Number;
  total_results: Number;
}

export interface SerijaTMDBI {
    id: Number,
    name: String;
    overview: String;
    number_of_seasons: Number;
    number_of_episodes: Number;
    popularity: Number;
    homepage: String;
    seasons: Array<Object>
  }
  