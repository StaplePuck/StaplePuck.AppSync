import { GraphQLResolveInfo, GraphQLScalarType, GraphQLScalarTypeConfig } from 'graphql';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type RequireFields<T, K extends keyof T> = Omit<T, K> & { [P in K]-?: NonNullable<T[P]> };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  AWSDateTime: { input: string; output: string; }
  AWSJSON: { input: any; output: any; }
};

export type CreateFantasyTeamInput = {
  gm?: InputMaybe<CreateUserInput>;
  leagueId: Scalars['String']['input'];
  name: Scalars['String']['input'];
};

export type CreateUserInput = {
  email: Scalars['String']['input'];
  id?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
};

export type FantasyLeaguePlayer = {
  __typename?: 'FantasyLeaguePlayer';
  calculatedScore: PlayerCalculatedScore;
  leagueId: Scalars['String']['output'];
  numberOfSelectedByTeams: Scalars['Int']['output'];
  player: Player;
  playerId: Scalars['String']['output'];
};

export type FantasyLeaguePlayerConnection = {
  __typename?: 'FantasyLeaguePlayerConnection';
  items: Array<Maybe<FantasyLeaguePlayer>>;
  nextToken?: Maybe<Scalars['String']['output']>;
};

export type FantasyTeam = {
  __typename?: 'FantasyTeam';
  fantasyTeamPlayers: Array<Maybe<FantasyTeamPlayer>>;
  gm: UserInfo;
  id: Scalars['String']['output'];
  isPaid?: Maybe<Scalars['Boolean']['output']>;
  isValid?: Maybe<Scalars['Boolean']['output']>;
  league: LeagueInfo;
  name: Scalars['String']['output'];
  rank: Scalars['Int']['output'];
  score: Scalars['Int']['output'];
  todaysScore: Scalars['Int']['output'];
};

export type FantasyTeamConnection = {
  __typename?: 'FantasyTeamConnection';
  items: Array<Maybe<FantasyTeam>>;
  nextToken?: Maybe<Scalars['String']['output']>;
};

export type FantasyTeamInfo = {
  __typename?: 'FantasyTeamInfo';
  gm: UserInfo;
  id: Scalars['String']['output'];
  isPaid?: Maybe<Scalars['Boolean']['output']>;
  isValid?: Maybe<Scalars['Boolean']['output']>;
  league: LeagueInfo;
  name: Scalars['String']['output'];
  rank: Scalars['Int']['output'];
  score: Scalars['Int']['output'];
  todaysScore: Scalars['Int']['output'];
};

export type FantasyTeamInfoConnection = {
  __typename?: 'FantasyTeamInfoConnection';
  items: Array<Maybe<FantasyTeamInfo>>;
  nextToken?: Maybe<Scalars['String']['output']>;
};

export type FantasyTeamPlayer = {
  __typename?: 'FantasyTeamPlayer';
  calculatedScore: PlayerCalculatedScore;
  fantasyTeamId: Scalars['String']['output'];
  player: Player;
  playerId: Scalars['String']['output'];
};

export type FantasyTeamPlayerInput = {
  id: Scalars['String']['input'];
};

export enum GameState {
  Active = 'Active',
  Eliminated = 'Eliminated',
  Inactive = 'Inactive'
}

export type HScore = {
  __typename?: 'HScore';
  leagueId: Scalars['String']['output'];
  playerId: Scalars['String']['output'];
  positionRank: Scalars['Int']['output'];
  rank: Scalars['Int']['output'];
  score: Scalars['Int']['output'];
  scores: Array<Maybe<HScoreItem>>;
  span?: Maybe<Span>;
  spanId: Scalars['String']['output'];
};

export type HScoreInput = {
  leagueId: Scalars['String']['input'];
  playerId: Scalars['String']['input'];
  positionRank: Scalars['Int']['input'];
  rank: Scalars['Int']['input'];
  score: Scalars['Int']['input'];
  scores: Array<InputMaybe<HScoreItemInput>>;
  seasonId: Scalars['String']['input'];
  span: SpanInput;
  spanId: Scalars['String']['input'];
};

export type HScoreItem = {
  __typename?: 'HScoreItem';
  positionRank: Scalars['Int']['output'];
  rank: Scalars['Int']['output'];
  score: Scalars['Int']['output'];
  scoringType?: Maybe<ScoringType>;
  scoringTypeId: Scalars['String']['output'];
};

export type HScoreItemInput = {
  positionRank: Scalars['Int']['input'];
  rank: Scalars['Int']['input'];
  score: Scalars['Int']['input'];
  scoringType: ScoringTypeInput;
  scoringTypeId: Scalars['String']['input'];
};

export type League = {
  __typename?: 'League';
  allowMultipleTeams: Scalars['Boolean']['output'];
  announcement?: Maybe<Scalars['String']['output']>;
  commissioners: Array<Maybe<UserInfo>>;
  description?: Maybe<Scalars['String']['output']>;
  fantasyTeams?: Maybe<Array<Maybe<FantasyTeamInfo>>>;
  id?: Maybe<Scalars['String']['output']>;
  isActive: Scalars['Boolean']['output'];
  isLocked: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  numberPerPositions?: Maybe<Array<Maybe<NumberPerPosition>>>;
  paymentInfo?: Maybe<Scalars['String']['output']>;
  playersPerTeam: Scalars['Int']['output'];
  scoringRules?: Maybe<Array<Maybe<ScoringRule>>>;
  season: Season;
};

export type LeagueInfo = {
  __typename?: 'LeagueInfo';
  id?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
};

export type LeagueInput = {
  allowMultipleTeams: Scalars['Boolean']['input'];
  announcement?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['String']['input'];
  isActive: Scalars['Boolean']['input'];
  isLocked: Scalars['Boolean']['input'];
  name: Scalars['String']['input'];
  numberPerPositions?: InputMaybe<Array<InputMaybe<NumberPerPositionInput>>>;
  paymentInfo?: InputMaybe<Scalars['String']['input']>;
  playersPerTeam: Scalars['Int']['input'];
  scoringRules?: InputMaybe<Array<InputMaybe<ScoringRuleInput>>>;
  season: SeasonInput;
  seasonId: Scalars['String']['input'];
};

export type Mutation = {
  __typename?: 'Mutation';
  addNotificationToken?: Maybe<NotificationToken>;
  createFantasyTeam: FantasyTeam;
  createLeague: League;
  createPlayer: Player;
  createPlayerHistory: PlayerHistory;
  createSeason: Season;
  createSpan: Span;
  createSport: Sport;
  createTeam: Team;
  createUser: User;
  removeNotificationToken?: Maybe<NotificationToken>;
  updateFantasyTeamLineup: FantasyTeam;
  updateFantasyTeamName: FantasyTeam;
  updateFantasyTeamPayment: FantasyTeam;
  updateFantasyTeamScore: FantasyTeam;
  updateLeague: League;
  updatePlayerCalculatedScore?: Maybe<PlayerCalculatedScoreUpdate>;
  updatePlayerStatsOnDate?: Maybe<PlayerStatsOnDate>;
  updateTeamState?: Maybe<Team>;
  updateUser: User;
};


export type MutationAddNotificationTokenArgs = {
  input: NotificationTokenInput;
};


export type MutationCreateFantasyTeamArgs = {
  input: CreateFantasyTeamInput;
};


export type MutationCreateLeagueArgs = {
  input: LeagueInput;
};


export type MutationCreatePlayerArgs = {
  input: PlayerInput;
};


export type MutationCreatePlayerHistoryArgs = {
  input: PlayerHistoryInput;
};


export type MutationCreateSeasonArgs = {
  input: SeasonInput;
};


export type MutationCreateSpanArgs = {
  input: SpanInput;
};


export type MutationCreateSportArgs = {
  input: SportInput;
};


export type MutationCreateTeamArgs = {
  input: TeamInput;
};


export type MutationCreateUserArgs = {
  input: CreateUserInput;
};


export type MutationRemoveNotificationTokenArgs = {
  input: RemoveNotificationTokenInput;
};


export type MutationUpdateFantasyTeamLineupArgs = {
  input: UpdateFantasyTeamLineupInput;
};


export type MutationUpdateFantasyTeamNameArgs = {
  input: UpdateFantasyTeamNameInput;
};


export type MutationUpdateFantasyTeamPaymentArgs = {
  input: UpdateFantasyTeamPaymentInput;
};


export type MutationUpdateFantasyTeamScoreArgs = {
  input: UpdateFantasyTeamScoreInput;
};


export type MutationUpdateLeagueArgs = {
  input: UpdateLeagueInput;
};


export type MutationUpdatePlayerCalculatedScoreArgs = {
  input?: InputMaybe<UpdatePlayerCalculatedScoreInput>;
};


export type MutationUpdatePlayerStatsOnDateArgs = {
  input: UpdatePlayerStatsInput;
};


export type MutationUpdateTeamStateArgs = {
  input: UpdateTeamStateInput;
};


export type MutationUpdateUserArgs = {
  input: UpdateUserInput;
};

export type NotificationToken = {
  __typename?: 'NotificationToken';
  created: Scalars['AWSDateTime']['output'];
  token: Scalars['String']['output'];
};

export type NotificationTokenInput = {
  token: Scalars['String']['input'];
};

export type NumberPerPosition = {
  __typename?: 'NumberPerPosition';
  count: Scalars['Int']['output'];
  positionType: PositionType;
};

export type NumberPerPositionInput = {
  count: Scalars['Int']['input'];
  positionType: PositionTypeInput;
};

export type Player = {
  __typename?: 'Player';
  externalId?: Maybe<Scalars['String']['output']>;
  externalId2?: Maybe<Scalars['String']['output']>;
  firstName: Scalars['String']['output'];
  fullName: Scalars['String']['output'];
  id: Scalars['String']['output'];
  lastName: Scalars['String']['output'];
  number: Scalars['Int']['output'];
  positionType?: Maybe<PositionType>;
  positionTypeId: Scalars['Int']['output'];
  seasonId: Scalars['String']['output'];
  shortName: Scalars['String']['output'];
  team: Team;
  teamId: Scalars['String']['output'];
};

export type PlayerCalculatedScore = {
  __typename?: 'PlayerCalculatedScore';
  gameState: GameState;
  leagueId: Scalars['String']['output'];
  playerId: Scalars['String']['output'];
  score: Scalars['Int']['output'];
  scoring: Array<Maybe<PlayerCalculatedScoreItem>>;
  todaysScore: Scalars['Int']['output'];
};

export type PlayerCalculatedScoreItem = {
  __typename?: 'PlayerCalculatedScoreItem';
  leagueId: Scalars['String']['output'];
  playerId: Scalars['String']['output'];
  scoringTypeId: Scalars['String']['output'];
  socre: Scalars['Int']['output'];
  todaysScore: Scalars['Int']['output'];
  todaysTotal: Scalars['Int']['output'];
  total: Scalars['Int']['output'];
};

export type PlayerCalculatedScoreItemInput = {
  scoringTypeId: Scalars['String']['input'];
  socre: Scalars['Int']['input'];
  todaysScore: Scalars['Int']['input'];
  todaysTotal: Scalars['Int']['input'];
  total: Scalars['Int']['input'];
};

export type PlayerCalculatedScoreUpdate = {
  __typename?: 'PlayerCalculatedScoreUpdate';
  fantasyTeams: Array<Maybe<Scalars['String']['output']>>;
  gameState: GameState;
  leagueId: Scalars['String']['output'];
  playerId: Scalars['String']['output'];
  score: Scalars['Int']['output'];
  scoring: Array<Maybe<PlayerCalculatedScoreItem>>;
  todaysScore: Scalars['Int']['output'];
};

export type PlayerConnection = {
  __typename?: 'PlayerConnection';
  items: Array<Maybe<Player>>;
  nextToken?: Maybe<Scalars['String']['output']>;
};

export type PlayerHistory = {
  __typename?: 'PlayerHistory';
  externalId?: Maybe<Scalars['String']['output']>;
  externalId2?: Maybe<Scalars['String']['output']>;
  firstName: Scalars['String']['output'];
  fullName: Scalars['String']['output'];
  hScores: Array<Maybe<HScore>>;
  id: Scalars['String']['output'];
  lastName: Scalars['String']['output'];
  leagueId: Scalars['String']['output'];
  number: Scalars['Int']['output'];
  positionType?: Maybe<PositionType>;
  positionTypeId: Scalars['Int']['output'];
  shortName: Scalars['String']['output'];
  team: Team;
  teamId: Scalars['String']['output'];
};

export type PlayerHistoryConnection = {
  __typename?: 'PlayerHistoryConnection';
  items: Array<Maybe<PlayerHistory>>;
  nextToken?: Maybe<Scalars['String']['output']>;
};

export type PlayerHistoryInput = {
  externalId?: InputMaybe<Scalars['String']['input']>;
  externalId2?: InputMaybe<Scalars['String']['input']>;
  firstName: Scalars['String']['input'];
  fullName: Scalars['String']['input'];
  hScores?: InputMaybe<Array<InputMaybe<HScoreInput>>>;
  id: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  leagueId: Scalars['String']['input'];
  number: Scalars['Int']['input'];
  positionType?: InputMaybe<PositionTypeInput>;
  positionTypeId: Scalars['Int']['input'];
  shortName: Scalars['String']['input'];
  team: TeamInput;
  teamId: Scalars['String']['input'];
};

export type PlayerInput = {
  externalId?: InputMaybe<Scalars['String']['input']>;
  externalId2?: InputMaybe<Scalars['String']['input']>;
  firstName: Scalars['String']['input'];
  fullName: Scalars['String']['input'];
  id: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  number: Scalars['Int']['input'];
  positionType?: InputMaybe<PositionTypeInput>;
  positionTypeId: Scalars['Int']['input'];
  seasonId: Scalars['String']['input'];
  shortName: Scalars['String']['input'];
  team: TeamInput;
  teamId: Scalars['String']['input'];
};

export type PlayerScore = {
  __typename?: 'PlayerScore';
  adminOverride?: Maybe<Scalars['Boolean']['output']>;
  scoringTypeId: Scalars['String']['output'];
  total: Scalars['Int']['output'];
};

export type PlayerScoreInput = {
  adminOverride?: InputMaybe<Scalars['Boolean']['input']>;
  scoringTypeId: Scalars['String']['input'];
  total: Scalars['Int']['input'];
};

export type PlayerStatsConnection = {
  __typename?: 'PlayerStatsConnection';
  items: Array<Maybe<PlayerStatsOnDate>>;
  nextToken?: Maybe<Scalars['String']['output']>;
};

export type PlayerStatsOnDate = {
  __typename?: 'PlayerStatsOnDate';
  gameDate: Scalars['String']['output'];
  playerId: Scalars['String']['output'];
  round: Scalars['Int']['output'];
  scores: Array<Maybe<PlayerScore>>;
  seasonId: Scalars['String']['output'];
};

export type PositionType = {
  __typename?: 'PositionType';
  id: Scalars['Int']['output'];
  name: Scalars['String']['output'];
  shortName: Scalars['String']['output'];
};

export type PositionTypeInput = {
  id: Scalars['Int']['input'];
  name: Scalars['String']['input'];
  shortName: Scalars['String']['input'];
};

export type Query = {
  __typename?: 'Query';
  fantasyLeaguePlayers?: Maybe<FantasyLeaguePlayerConnection>;
  fantasyTeam?: Maybe<FantasyTeam>;
  fantasyTeams?: Maybe<FantasyTeamInfoConnection>;
  league?: Maybe<League>;
  myFantasyTeams?: Maybe<FantasyTeamConnection>;
  playerStats?: Maybe<PlayerStatsConnection>;
  playerStatsForPlayer?: Maybe<PlayerStatsConnection>;
  playerStatsOnDate?: Maybe<PlayerStatsConnection>;
  playersBySeason?: Maybe<PlayerConnection>;
  playersHistoryByLeague?: Maybe<PlayerHistoryConnection>;
  season?: Maybe<Season>;
  spans?: Maybe<SpanConnection>;
  teamsBySeason?: Maybe<TeamConnection>;
  user?: Maybe<User>;
};


export type QueryFantasyLeaguePlayersArgs = {
  leagueId: Scalars['ID']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  nextToken?: InputMaybe<Scalars['String']['input']>;
  positionTypeId?: InputMaybe<Scalars['ID']['input']>;
  teamId?: InputMaybe<Scalars['ID']['input']>;
};


export type QueryFantasyTeamArgs = {
  fantasyTeamId: Scalars['ID']['input'];
};


export type QueryFantasyTeamsArgs = {
  leagueId: Scalars['ID']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  nextToken?: InputMaybe<Scalars['String']['input']>;
};


export type QueryLeagueArgs = {
  leagueId: Scalars['ID']['input'];
};


export type QueryMyFantasyTeamsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  nextToken?: InputMaybe<Scalars['String']['input']>;
};


export type QueryPlayerStatsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  nextToken?: InputMaybe<Scalars['String']['input']>;
  seasonId: Scalars['ID']['input'];
};


export type QueryPlayerStatsForPlayerArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  nextToken?: InputMaybe<Scalars['String']['input']>;
  playerId: Scalars['ID']['input'];
  seasonId: Scalars['ID']['input'];
};


export type QueryPlayerStatsOnDateArgs = {
  gameDate: Scalars['ID']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  nextToken?: InputMaybe<Scalars['String']['input']>;
  seasonId: Scalars['ID']['input'];
};


export type QueryPlayersBySeasonArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  nextToken?: InputMaybe<Scalars['String']['input']>;
  seasonId: Scalars['ID']['input'];
};


export type QueryPlayersHistoryByLeagueArgs = {
  leagueId: Scalars['ID']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  nextToken?: InputMaybe<Scalars['String']['input']>;
  positionTypeId?: InputMaybe<Scalars['ID']['input']>;
  teamId?: InputMaybe<Scalars['ID']['input']>;
};


export type QuerySeasonArgs = {
  seasonId: Scalars['ID']['input'];
};


export type QuerySpansArgs = {
  leagueId: Scalars['ID']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  nextToken?: InputMaybe<Scalars['String']['input']>;
};


export type QueryTeamsBySeasonArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  nextToken?: InputMaybe<Scalars['String']['input']>;
  seasonId: Scalars['ID']['input'];
};

export type RemoveNotificationTokenInput = {
  token: Scalars['String']['input'];
  userId: Scalars['String']['input'];
};

export type ScoringRule = {
  __typename?: 'ScoringRule';
  positionType?: Maybe<PositionType>;
  positionTypeId: Scalars['Int']['output'];
  scoringType?: Maybe<ScoringType>;
  scoringTypeId: Scalars['String']['output'];
  scoringWeight?: Maybe<Scalars['Float']['output']>;
};

export type ScoringRuleInput = {
  positionType?: InputMaybe<PositionTypeInput>;
  positionTypeId: Scalars['Int']['input'];
  scoringType?: InputMaybe<ScoringTypeInput>;
  scoringTypeId: Scalars['String']['input'];
  scoringWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type ScoringType = {
  __typename?: 'ScoringType';
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  shortName: Scalars['String']['output'];
};

export type ScoringTypeInput = {
  id: Scalars['String']['input'];
  name: Scalars['String']['input'];
  shortName: Scalars['String']['input'];
};

export type Season = {
  __typename?: 'Season';
  externalId: Scalars['String']['output'];
  externalPlayerUrl?: Maybe<Scalars['String']['output']>;
  externalPlayerUrl2?: Maybe<Scalars['String']['output']>;
  fullName: Scalars['String']['output'];
  id: Scalars['String']['output'];
  isPlayoffs?: Maybe<Scalars['Boolean']['output']>;
  sport?: Maybe<Sport>;
  sportId: Scalars['String']['output'];
  startRound?: Maybe<Scalars['Int']['output']>;
};

export type SeasonInput = {
  externalId: Scalars['String']['input'];
  externalPlayerUrl?: InputMaybe<Scalars['String']['input']>;
  externalPlayerUrl2?: InputMaybe<Scalars['String']['input']>;
  fullName: Scalars['String']['input'];
  id?: InputMaybe<Scalars['String']['input']>;
  isPlayoffs?: InputMaybe<Scalars['Boolean']['input']>;
  sport?: InputMaybe<SportInput>;
  sportId: Scalars['String']['input'];
  startRound?: InputMaybe<Scalars['Int']['input']>;
};

export type Span = {
  __typename?: 'Span';
  description: Scalars['String']['output'];
  endDate: Scalars['String']['output'];
  id: Scalars['String']['output'];
  leagueId: Scalars['String']['output'];
  name: Scalars['String']['output'];
  seasonId: Scalars['String']['output'];
  startDate: Scalars['String']['output'];
};

export type SpanConnection = {
  __typename?: 'SpanConnection';
  items: Array<Maybe<Span>>;
  nextToken?: Maybe<Scalars['String']['output']>;
};

export type SpanInput = {
  description: Scalars['String']['input'];
  endDate: Scalars['String']['input'];
  id: Scalars['String']['input'];
  leagueId: Scalars['String']['input'];
  name: Scalars['String']['input'];
  seasonId: Scalars['String']['input'];
  startDate: Scalars['String']['input'];
};

export type Sport = {
  __typename?: 'Sport';
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  positionTypes?: Maybe<Array<Maybe<PositionType>>>;
  scoringTypes?: Maybe<Array<Maybe<ScoringType>>>;
};

export type SportInput = {
  id: Scalars['String']['input'];
  name: Scalars['String']['input'];
  positionTypes?: InputMaybe<Array<InputMaybe<PositionTypeInput>>>;
  scoringTypes?: InputMaybe<Array<InputMaybe<ScoringTypeInput>>>;
};

export type Subscription = {
  __typename?: 'Subscription';
  fantasyTeamScoreUpdated?: Maybe<FantasyTeam>;
  playerCalculatedScoreUpdated?: Maybe<PlayerCalculatedScoreUpdate>;
};


export type SubscriptionFantasyTeamScoreUpdatedArgs = {
  fantasyTeamId: Scalars['ID']['input'];
  leagueId: Scalars['ID']['input'];
};


export type SubscriptionPlayerCalculatedScoreUpdatedArgs = {
  leagueId: Scalars['ID']['input'];
  playerId: Scalars['ID']['input'];
};

export type Team = {
  __typename?: 'Team';
  externalId?: Maybe<Scalars['String']['output']>;
  externalId2?: Maybe<Scalars['String']['output']>;
  fullName: Scalars['String']['output'];
  gameState?: Maybe<GameState>;
  id: Scalars['String']['output'];
  locationName: Scalars['String']['output'];
  name: Scalars['String']['output'];
  seasonId: Scalars['String']['output'];
  shortName: Scalars['String']['output'];
};

export type TeamConnection = {
  __typename?: 'TeamConnection';
  items: Array<Maybe<Team>>;
  nextToken?: Maybe<Scalars['String']['output']>;
};

export type TeamInput = {
  externalId?: InputMaybe<Scalars['String']['input']>;
  externalId2?: InputMaybe<Scalars['String']['input']>;
  fullName: Scalars['String']['input'];
  id: Scalars['String']['input'];
  locationName: Scalars['String']['input'];
  name: Scalars['String']['input'];
  seasonId: Scalars['String']['input'];
  shortName: Scalars['String']['input'];
};

export type UpdateFantasyTeamLineupInput = {
  fantasyLeaguePlayers: Array<InputMaybe<FantasyTeamPlayerInput>>;
  id: Scalars['String']['input'];
};

export type UpdateFantasyTeamNameInput = {
  id: Scalars['String']['input'];
  name: Scalars['String']['input'];
};

export type UpdateFantasyTeamPaymentInput = {
  id: Scalars['String']['input'];
  isPaid: Scalars['Boolean']['input'];
};

export type UpdateFantasyTeamScoreInput = {
  fantasyTeamId: Scalars['ID']['input'];
  scoreSeason: Scalars['Int']['input'];
  scoreToday: Scalars['Int']['input'];
};

export type UpdateLeagueInput = {
  allowMultipleTeams?: InputMaybe<Scalars['Boolean']['input']>;
  announcement?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['String']['input'];
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isLocked?: InputMaybe<Scalars['Boolean']['input']>;
  numberPerPositions?: InputMaybe<Array<InputMaybe<NumberPerPositionInput>>>;
  paymentInfo?: InputMaybe<Scalars['String']['input']>;
  playersPerTeam?: InputMaybe<Scalars['Int']['input']>;
  scoringRules?: InputMaybe<Array<InputMaybe<ScoringRuleInput>>>;
};

export type UpdatePlayerCalculatedScoreInput = {
  gameState: GameState;
  leagueId: Scalars['String']['input'];
  playerId: Scalars['String']['input'];
  score: Scalars['Int']['input'];
  scoring: Array<InputMaybe<PlayerCalculatedScoreItemInput>>;
  todaysScore: Scalars['Int']['input'];
};

export type UpdatePlayerStatsInput = {
  gameDate: Scalars['String']['input'];
  playerId: Scalars['String']['input'];
  playerScore: PlayerScoreInput;
  round: Scalars['Int']['input'];
  seasonId: Scalars['String']['input'];
};

export type UpdateTeamStateInput = {
  gameState: GameState;
  seasonId: Scalars['String']['input'];
  teamId: Scalars['String']['input'];
};

export type UpdateUserInput = {
  email: Scalars['String']['input'];
  receiveEmails?: InputMaybe<Scalars['Boolean']['input']>;
  receiveNegativeNotifications?: InputMaybe<Scalars['Boolean']['input']>;
  receiveNotifications?: InputMaybe<Scalars['Boolean']['input']>;
};

export type User = {
  __typename?: 'User';
  email: Scalars['String']['output'];
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  notificationTokens: Array<Maybe<NotificationToken>>;
  receiveEmails?: Maybe<Scalars['Boolean']['output']>;
  receiveNegativeNotifications?: Maybe<Scalars['Boolean']['output']>;
  receiveNotifications?: Maybe<Scalars['Boolean']['output']>;
};

export type UserInfo = {
  __typename?: 'UserInfo';
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
};

export type WithIndex<TObject> = TObject & Record<string, any>;
export type ResolversObject<TObject> = WithIndex<TObject>;

export type ResolverTypeWrapper<T> = Promise<T> | T;


export type ResolverWithResolve<TResult, TParent, TContext, TArgs> = {
  resolve: ResolverFn<TResult, TParent, TContext, TArgs>;
};
export type Resolver<TResult, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> = ResolverFn<TResult, TParent, TContext, TArgs> | ResolverWithResolve<TResult, TParent, TContext, TArgs>;

export type ResolverFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => Promise<TResult> | TResult;

export type SubscriptionSubscribeFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => AsyncIterable<TResult> | Promise<AsyncIterable<TResult>>;

export type SubscriptionResolveFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;

export interface SubscriptionSubscriberObject<TResult, TKey extends string, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<{ [key in TKey]: TResult }, TParent, TContext, TArgs>;
  resolve?: SubscriptionResolveFn<TResult, { [key in TKey]: TResult }, TContext, TArgs>;
}

export interface SubscriptionResolverObject<TResult, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<any, TParent, TContext, TArgs>;
  resolve: SubscriptionResolveFn<TResult, any, TContext, TArgs>;
}

export type SubscriptionObject<TResult, TKey extends string, TParent, TContext, TArgs> =
  | SubscriptionSubscriberObject<TResult, TKey, TParent, TContext, TArgs>
  | SubscriptionResolverObject<TResult, TParent, TContext, TArgs>;

export type SubscriptionResolver<TResult, TKey extends string, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> =
  | ((...args: any[]) => SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>)
  | SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>;

export type TypeResolveFn<TTypes, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>> = (
  parent: TParent,
  context: TContext,
  info: GraphQLResolveInfo
) => Maybe<TTypes> | Promise<Maybe<TTypes>>;

export type IsTypeOfResolverFn<T = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>> = (obj: T, context: TContext, info: GraphQLResolveInfo) => boolean | Promise<boolean>;

export type NextResolverFn<T> = () => Promise<T>;

export type DirectiveResolverFn<TResult = Record<PropertyKey, never>, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> = (
  next: NextResolverFn<TResult>,
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;





/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = ResolversObject<{
  AWSDateTime: ResolverTypeWrapper<Scalars['AWSDateTime']['output']>;
  AWSJSON: ResolverTypeWrapper<Scalars['AWSJSON']['output']>;
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  CreateFantasyTeamInput: CreateFantasyTeamInput;
  CreateUserInput: CreateUserInput;
  FantasyLeaguePlayer: ResolverTypeWrapper<FantasyLeaguePlayer>;
  FantasyLeaguePlayerConnection: ResolverTypeWrapper<FantasyLeaguePlayerConnection>;
  FantasyTeam: ResolverTypeWrapper<FantasyTeam>;
  FantasyTeamConnection: ResolverTypeWrapper<FantasyTeamConnection>;
  FantasyTeamInfo: ResolverTypeWrapper<FantasyTeamInfo>;
  FantasyTeamInfoConnection: ResolverTypeWrapper<FantasyTeamInfoConnection>;
  FantasyTeamPlayer: ResolverTypeWrapper<FantasyTeamPlayer>;
  FantasyTeamPlayerInput: FantasyTeamPlayerInput;
  Float: ResolverTypeWrapper<Scalars['Float']['output']>;
  GameState: GameState;
  HScore: ResolverTypeWrapper<HScore>;
  HScoreInput: HScoreInput;
  HScoreItem: ResolverTypeWrapper<HScoreItem>;
  HScoreItemInput: HScoreItemInput;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  League: ResolverTypeWrapper<League>;
  LeagueInfo: ResolverTypeWrapper<LeagueInfo>;
  LeagueInput: LeagueInput;
  Mutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  NotificationToken: ResolverTypeWrapper<NotificationToken>;
  NotificationTokenInput: NotificationTokenInput;
  NumberPerPosition: ResolverTypeWrapper<NumberPerPosition>;
  NumberPerPositionInput: NumberPerPositionInput;
  Player: ResolverTypeWrapper<Player>;
  PlayerCalculatedScore: ResolverTypeWrapper<PlayerCalculatedScore>;
  PlayerCalculatedScoreItem: ResolverTypeWrapper<PlayerCalculatedScoreItem>;
  PlayerCalculatedScoreItemInput: PlayerCalculatedScoreItemInput;
  PlayerCalculatedScoreUpdate: ResolverTypeWrapper<PlayerCalculatedScoreUpdate>;
  PlayerConnection: ResolverTypeWrapper<PlayerConnection>;
  PlayerHistory: ResolverTypeWrapper<PlayerHistory>;
  PlayerHistoryConnection: ResolverTypeWrapper<PlayerHistoryConnection>;
  PlayerHistoryInput: PlayerHistoryInput;
  PlayerInput: PlayerInput;
  PlayerScore: ResolverTypeWrapper<PlayerScore>;
  PlayerScoreInput: PlayerScoreInput;
  PlayerStatsConnection: ResolverTypeWrapper<PlayerStatsConnection>;
  PlayerStatsOnDate: ResolverTypeWrapper<PlayerStatsOnDate>;
  PositionType: ResolverTypeWrapper<PositionType>;
  PositionTypeInput: PositionTypeInput;
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  RemoveNotificationTokenInput: RemoveNotificationTokenInput;
  ScoringRule: ResolverTypeWrapper<ScoringRule>;
  ScoringRuleInput: ScoringRuleInput;
  ScoringType: ResolverTypeWrapper<ScoringType>;
  ScoringTypeInput: ScoringTypeInput;
  Season: ResolverTypeWrapper<Season>;
  SeasonInput: SeasonInput;
  Span: ResolverTypeWrapper<Span>;
  SpanConnection: ResolverTypeWrapper<SpanConnection>;
  SpanInput: SpanInput;
  Sport: ResolverTypeWrapper<Sport>;
  SportInput: SportInput;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  Subscription: ResolverTypeWrapper<Record<PropertyKey, never>>;
  Team: ResolverTypeWrapper<Team>;
  TeamConnection: ResolverTypeWrapper<TeamConnection>;
  TeamInput: TeamInput;
  UpdateFantasyTeamLineupInput: UpdateFantasyTeamLineupInput;
  UpdateFantasyTeamNameInput: UpdateFantasyTeamNameInput;
  UpdateFantasyTeamPaymentInput: UpdateFantasyTeamPaymentInput;
  UpdateFantasyTeamScoreInput: UpdateFantasyTeamScoreInput;
  UpdateLeagueInput: UpdateLeagueInput;
  UpdatePlayerCalculatedScoreInput: UpdatePlayerCalculatedScoreInput;
  UpdatePlayerStatsInput: UpdatePlayerStatsInput;
  UpdateTeamStateInput: UpdateTeamStateInput;
  UpdateUserInput: UpdateUserInput;
  User: ResolverTypeWrapper<User>;
  UserInfo: ResolverTypeWrapper<UserInfo>;
}>;

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = ResolversObject<{
  AWSDateTime: Scalars['AWSDateTime']['output'];
  AWSJSON: Scalars['AWSJSON']['output'];
  Boolean: Scalars['Boolean']['output'];
  CreateFantasyTeamInput: CreateFantasyTeamInput;
  CreateUserInput: CreateUserInput;
  FantasyLeaguePlayer: FantasyLeaguePlayer;
  FantasyLeaguePlayerConnection: FantasyLeaguePlayerConnection;
  FantasyTeam: FantasyTeam;
  FantasyTeamConnection: FantasyTeamConnection;
  FantasyTeamInfo: FantasyTeamInfo;
  FantasyTeamInfoConnection: FantasyTeamInfoConnection;
  FantasyTeamPlayer: FantasyTeamPlayer;
  FantasyTeamPlayerInput: FantasyTeamPlayerInput;
  Float: Scalars['Float']['output'];
  HScore: HScore;
  HScoreInput: HScoreInput;
  HScoreItem: HScoreItem;
  HScoreItemInput: HScoreItemInput;
  ID: Scalars['ID']['output'];
  Int: Scalars['Int']['output'];
  League: League;
  LeagueInfo: LeagueInfo;
  LeagueInput: LeagueInput;
  Mutation: Record<PropertyKey, never>;
  NotificationToken: NotificationToken;
  NotificationTokenInput: NotificationTokenInput;
  NumberPerPosition: NumberPerPosition;
  NumberPerPositionInput: NumberPerPositionInput;
  Player: Player;
  PlayerCalculatedScore: PlayerCalculatedScore;
  PlayerCalculatedScoreItem: PlayerCalculatedScoreItem;
  PlayerCalculatedScoreItemInput: PlayerCalculatedScoreItemInput;
  PlayerCalculatedScoreUpdate: PlayerCalculatedScoreUpdate;
  PlayerConnection: PlayerConnection;
  PlayerHistory: PlayerHistory;
  PlayerHistoryConnection: PlayerHistoryConnection;
  PlayerHistoryInput: PlayerHistoryInput;
  PlayerInput: PlayerInput;
  PlayerScore: PlayerScore;
  PlayerScoreInput: PlayerScoreInput;
  PlayerStatsConnection: PlayerStatsConnection;
  PlayerStatsOnDate: PlayerStatsOnDate;
  PositionType: PositionType;
  PositionTypeInput: PositionTypeInput;
  Query: Record<PropertyKey, never>;
  RemoveNotificationTokenInput: RemoveNotificationTokenInput;
  ScoringRule: ScoringRule;
  ScoringRuleInput: ScoringRuleInput;
  ScoringType: ScoringType;
  ScoringTypeInput: ScoringTypeInput;
  Season: Season;
  SeasonInput: SeasonInput;
  Span: Span;
  SpanConnection: SpanConnection;
  SpanInput: SpanInput;
  Sport: Sport;
  SportInput: SportInput;
  String: Scalars['String']['output'];
  Subscription: Record<PropertyKey, never>;
  Team: Team;
  TeamConnection: TeamConnection;
  TeamInput: TeamInput;
  UpdateFantasyTeamLineupInput: UpdateFantasyTeamLineupInput;
  UpdateFantasyTeamNameInput: UpdateFantasyTeamNameInput;
  UpdateFantasyTeamPaymentInput: UpdateFantasyTeamPaymentInput;
  UpdateFantasyTeamScoreInput: UpdateFantasyTeamScoreInput;
  UpdateLeagueInput: UpdateLeagueInput;
  UpdatePlayerCalculatedScoreInput: UpdatePlayerCalculatedScoreInput;
  UpdatePlayerStatsInput: UpdatePlayerStatsInput;
  UpdateTeamStateInput: UpdateTeamStateInput;
  UpdateUserInput: UpdateUserInput;
  User: User;
  UserInfo: UserInfo;
}>;

export interface AwsDateTimeScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['AWSDateTime'], any> {
  name: 'AWSDateTime';
}

export interface AwsjsonScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['AWSJSON'], any> {
  name: 'AWSJSON';
}

export type FantasyLeaguePlayerResolvers<ContextType = any, ParentType extends ResolversParentTypes['FantasyLeaguePlayer'] = ResolversParentTypes['FantasyLeaguePlayer']> = ResolversObject<{
  calculatedScore?: Resolver<ResolversTypes['PlayerCalculatedScore'], ParentType, ContextType>;
  leagueId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  numberOfSelectedByTeams?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  player?: Resolver<ResolversTypes['Player'], ParentType, ContextType>;
  playerId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type FantasyLeaguePlayerConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['FantasyLeaguePlayerConnection'] = ResolversParentTypes['FantasyLeaguePlayerConnection']> = ResolversObject<{
  items?: Resolver<Array<Maybe<ResolversTypes['FantasyLeaguePlayer']>>, ParentType, ContextType>;
  nextToken?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type FantasyTeamResolvers<ContextType = any, ParentType extends ResolversParentTypes['FantasyTeam'] = ResolversParentTypes['FantasyTeam']> = ResolversObject<{
  fantasyTeamPlayers?: Resolver<Array<Maybe<ResolversTypes['FantasyTeamPlayer']>>, ParentType, ContextType>;
  gm?: Resolver<ResolversTypes['UserInfo'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  isPaid?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  isValid?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  league?: Resolver<ResolversTypes['LeagueInfo'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  rank?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  score?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  todaysScore?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type FantasyTeamConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['FantasyTeamConnection'] = ResolversParentTypes['FantasyTeamConnection']> = ResolversObject<{
  items?: Resolver<Array<Maybe<ResolversTypes['FantasyTeam']>>, ParentType, ContextType>;
  nextToken?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type FantasyTeamInfoResolvers<ContextType = any, ParentType extends ResolversParentTypes['FantasyTeamInfo'] = ResolversParentTypes['FantasyTeamInfo']> = ResolversObject<{
  gm?: Resolver<ResolversTypes['UserInfo'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  isPaid?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  isValid?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  league?: Resolver<ResolversTypes['LeagueInfo'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  rank?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  score?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  todaysScore?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type FantasyTeamInfoConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['FantasyTeamInfoConnection'] = ResolversParentTypes['FantasyTeamInfoConnection']> = ResolversObject<{
  items?: Resolver<Array<Maybe<ResolversTypes['FantasyTeamInfo']>>, ParentType, ContextType>;
  nextToken?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type FantasyTeamPlayerResolvers<ContextType = any, ParentType extends ResolversParentTypes['FantasyTeamPlayer'] = ResolversParentTypes['FantasyTeamPlayer']> = ResolversObject<{
  calculatedScore?: Resolver<ResolversTypes['PlayerCalculatedScore'], ParentType, ContextType>;
  fantasyTeamId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  player?: Resolver<ResolversTypes['Player'], ParentType, ContextType>;
  playerId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type HScoreResolvers<ContextType = any, ParentType extends ResolversParentTypes['HScore'] = ResolversParentTypes['HScore']> = ResolversObject<{
  leagueId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  playerId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  positionRank?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  rank?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  score?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  scores?: Resolver<Array<Maybe<ResolversTypes['HScoreItem']>>, ParentType, ContextType>;
  span?: Resolver<Maybe<ResolversTypes['Span']>, ParentType, ContextType>;
  spanId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type HScoreItemResolvers<ContextType = any, ParentType extends ResolversParentTypes['HScoreItem'] = ResolversParentTypes['HScoreItem']> = ResolversObject<{
  positionRank?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  rank?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  score?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  scoringType?: Resolver<Maybe<ResolversTypes['ScoringType']>, ParentType, ContextType>;
  scoringTypeId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type LeagueResolvers<ContextType = any, ParentType extends ResolversParentTypes['League'] = ResolversParentTypes['League']> = ResolversObject<{
  allowMultipleTeams?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  announcement?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  commissioners?: Resolver<Array<Maybe<ResolversTypes['UserInfo']>>, ParentType, ContextType>;
  description?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  fantasyTeams?: Resolver<Maybe<Array<Maybe<ResolversTypes['FantasyTeamInfo']>>>, ParentType, ContextType>;
  id?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  isActive?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  isLocked?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  numberPerPositions?: Resolver<Maybe<Array<Maybe<ResolversTypes['NumberPerPosition']>>>, ParentType, ContextType>;
  paymentInfo?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  playersPerTeam?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  scoringRules?: Resolver<Maybe<Array<Maybe<ResolversTypes['ScoringRule']>>>, ParentType, ContextType>;
  season?: Resolver<ResolversTypes['Season'], ParentType, ContextType>;
}>;

export type LeagueInfoResolvers<ContextType = any, ParentType extends ResolversParentTypes['LeagueInfo'] = ResolversParentTypes['LeagueInfo']> = ResolversObject<{
  id?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type MutationResolvers<ContextType = any, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = ResolversObject<{
  addNotificationToken?: Resolver<Maybe<ResolversTypes['NotificationToken']>, ParentType, ContextType, RequireFields<MutationAddNotificationTokenArgs, 'input'>>;
  createFantasyTeam?: Resolver<ResolversTypes['FantasyTeam'], ParentType, ContextType, RequireFields<MutationCreateFantasyTeamArgs, 'input'>>;
  createLeague?: Resolver<ResolversTypes['League'], ParentType, ContextType, RequireFields<MutationCreateLeagueArgs, 'input'>>;
  createPlayer?: Resolver<ResolversTypes['Player'], ParentType, ContextType, RequireFields<MutationCreatePlayerArgs, 'input'>>;
  createPlayerHistory?: Resolver<ResolversTypes['PlayerHistory'], ParentType, ContextType, RequireFields<MutationCreatePlayerHistoryArgs, 'input'>>;
  createSeason?: Resolver<ResolversTypes['Season'], ParentType, ContextType, RequireFields<MutationCreateSeasonArgs, 'input'>>;
  createSpan?: Resolver<ResolversTypes['Span'], ParentType, ContextType, RequireFields<MutationCreateSpanArgs, 'input'>>;
  createSport?: Resolver<ResolversTypes['Sport'], ParentType, ContextType, RequireFields<MutationCreateSportArgs, 'input'>>;
  createTeam?: Resolver<ResolversTypes['Team'], ParentType, ContextType, RequireFields<MutationCreateTeamArgs, 'input'>>;
  createUser?: Resolver<ResolversTypes['User'], ParentType, ContextType, RequireFields<MutationCreateUserArgs, 'input'>>;
  removeNotificationToken?: Resolver<Maybe<ResolversTypes['NotificationToken']>, ParentType, ContextType, RequireFields<MutationRemoveNotificationTokenArgs, 'input'>>;
  updateFantasyTeamLineup?: Resolver<ResolversTypes['FantasyTeam'], ParentType, ContextType, RequireFields<MutationUpdateFantasyTeamLineupArgs, 'input'>>;
  updateFantasyTeamName?: Resolver<ResolversTypes['FantasyTeam'], ParentType, ContextType, RequireFields<MutationUpdateFantasyTeamNameArgs, 'input'>>;
  updateFantasyTeamPayment?: Resolver<ResolversTypes['FantasyTeam'], ParentType, ContextType, RequireFields<MutationUpdateFantasyTeamPaymentArgs, 'input'>>;
  updateFantasyTeamScore?: Resolver<ResolversTypes['FantasyTeam'], ParentType, ContextType, RequireFields<MutationUpdateFantasyTeamScoreArgs, 'input'>>;
  updateLeague?: Resolver<ResolversTypes['League'], ParentType, ContextType, RequireFields<MutationUpdateLeagueArgs, 'input'>>;
  updatePlayerCalculatedScore?: Resolver<Maybe<ResolversTypes['PlayerCalculatedScoreUpdate']>, ParentType, ContextType, Partial<MutationUpdatePlayerCalculatedScoreArgs>>;
  updatePlayerStatsOnDate?: Resolver<Maybe<ResolversTypes['PlayerStatsOnDate']>, ParentType, ContextType, RequireFields<MutationUpdatePlayerStatsOnDateArgs, 'input'>>;
  updateTeamState?: Resolver<Maybe<ResolversTypes['Team']>, ParentType, ContextType, RequireFields<MutationUpdateTeamStateArgs, 'input'>>;
  updateUser?: Resolver<ResolversTypes['User'], ParentType, ContextType, RequireFields<MutationUpdateUserArgs, 'input'>>;
}>;

export type NotificationTokenResolvers<ContextType = any, ParentType extends ResolversParentTypes['NotificationToken'] = ResolversParentTypes['NotificationToken']> = ResolversObject<{
  created?: Resolver<ResolversTypes['AWSDateTime'], ParentType, ContextType>;
  token?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type NumberPerPositionResolvers<ContextType = any, ParentType extends ResolversParentTypes['NumberPerPosition'] = ResolversParentTypes['NumberPerPosition']> = ResolversObject<{
  count?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  positionType?: Resolver<ResolversTypes['PositionType'], ParentType, ContextType>;
}>;

export type PlayerResolvers<ContextType = any, ParentType extends ResolversParentTypes['Player'] = ResolversParentTypes['Player']> = ResolversObject<{
  externalId?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  externalId2?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  firstName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  fullName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  lastName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  number?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  positionType?: Resolver<Maybe<ResolversTypes['PositionType']>, ParentType, ContextType>;
  positionTypeId?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  seasonId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  shortName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  team?: Resolver<ResolversTypes['Team'], ParentType, ContextType>;
  teamId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type PlayerCalculatedScoreResolvers<ContextType = any, ParentType extends ResolversParentTypes['PlayerCalculatedScore'] = ResolversParentTypes['PlayerCalculatedScore']> = ResolversObject<{
  gameState?: Resolver<ResolversTypes['GameState'], ParentType, ContextType>;
  leagueId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  playerId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  score?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  scoring?: Resolver<Array<Maybe<ResolversTypes['PlayerCalculatedScoreItem']>>, ParentType, ContextType>;
  todaysScore?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type PlayerCalculatedScoreItemResolvers<ContextType = any, ParentType extends ResolversParentTypes['PlayerCalculatedScoreItem'] = ResolversParentTypes['PlayerCalculatedScoreItem']> = ResolversObject<{
  leagueId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  playerId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  scoringTypeId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  socre?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  todaysScore?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  todaysTotal?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  total?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type PlayerCalculatedScoreUpdateResolvers<ContextType = any, ParentType extends ResolversParentTypes['PlayerCalculatedScoreUpdate'] = ResolversParentTypes['PlayerCalculatedScoreUpdate']> = ResolversObject<{
  fantasyTeams?: Resolver<Array<Maybe<ResolversTypes['String']>>, ParentType, ContextType>;
  gameState?: Resolver<ResolversTypes['GameState'], ParentType, ContextType>;
  leagueId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  playerId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  score?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  scoring?: Resolver<Array<Maybe<ResolversTypes['PlayerCalculatedScoreItem']>>, ParentType, ContextType>;
  todaysScore?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type PlayerConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['PlayerConnection'] = ResolversParentTypes['PlayerConnection']> = ResolversObject<{
  items?: Resolver<Array<Maybe<ResolversTypes['Player']>>, ParentType, ContextType>;
  nextToken?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type PlayerHistoryResolvers<ContextType = any, ParentType extends ResolversParentTypes['PlayerHistory'] = ResolversParentTypes['PlayerHistory']> = ResolversObject<{
  externalId?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  externalId2?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  firstName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  fullName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  hScores?: Resolver<Array<Maybe<ResolversTypes['HScore']>>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  lastName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  leagueId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  number?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  positionType?: Resolver<Maybe<ResolversTypes['PositionType']>, ParentType, ContextType>;
  positionTypeId?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  shortName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  team?: Resolver<ResolversTypes['Team'], ParentType, ContextType>;
  teamId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type PlayerHistoryConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['PlayerHistoryConnection'] = ResolversParentTypes['PlayerHistoryConnection']> = ResolversObject<{
  items?: Resolver<Array<Maybe<ResolversTypes['PlayerHistory']>>, ParentType, ContextType>;
  nextToken?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type PlayerScoreResolvers<ContextType = any, ParentType extends ResolversParentTypes['PlayerScore'] = ResolversParentTypes['PlayerScore']> = ResolversObject<{
  adminOverride?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  scoringTypeId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  total?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type PlayerStatsConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['PlayerStatsConnection'] = ResolversParentTypes['PlayerStatsConnection']> = ResolversObject<{
  items?: Resolver<Array<Maybe<ResolversTypes['PlayerStatsOnDate']>>, ParentType, ContextType>;
  nextToken?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type PlayerStatsOnDateResolvers<ContextType = any, ParentType extends ResolversParentTypes['PlayerStatsOnDate'] = ResolversParentTypes['PlayerStatsOnDate']> = ResolversObject<{
  gameDate?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  playerId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  round?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  scores?: Resolver<Array<Maybe<ResolversTypes['PlayerScore']>>, ParentType, ContextType>;
  seasonId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type PositionTypeResolvers<ContextType = any, ParentType extends ResolversParentTypes['PositionType'] = ResolversParentTypes['PositionType']> = ResolversObject<{
  id?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  shortName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type QueryResolvers<ContextType = any, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = ResolversObject<{
  fantasyLeaguePlayers?: Resolver<Maybe<ResolversTypes['FantasyLeaguePlayerConnection']>, ParentType, ContextType, RequireFields<QueryFantasyLeaguePlayersArgs, 'leagueId'>>;
  fantasyTeam?: Resolver<Maybe<ResolversTypes['FantasyTeam']>, ParentType, ContextType, RequireFields<QueryFantasyTeamArgs, 'fantasyTeamId'>>;
  fantasyTeams?: Resolver<Maybe<ResolversTypes['FantasyTeamInfoConnection']>, ParentType, ContextType, RequireFields<QueryFantasyTeamsArgs, 'leagueId'>>;
  league?: Resolver<Maybe<ResolversTypes['League']>, ParentType, ContextType, RequireFields<QueryLeagueArgs, 'leagueId'>>;
  myFantasyTeams?: Resolver<Maybe<ResolversTypes['FantasyTeamConnection']>, ParentType, ContextType, Partial<QueryMyFantasyTeamsArgs>>;
  playerStats?: Resolver<Maybe<ResolversTypes['PlayerStatsConnection']>, ParentType, ContextType, RequireFields<QueryPlayerStatsArgs, 'seasonId'>>;
  playerStatsForPlayer?: Resolver<Maybe<ResolversTypes['PlayerStatsConnection']>, ParentType, ContextType, RequireFields<QueryPlayerStatsForPlayerArgs, 'playerId' | 'seasonId'>>;
  playerStatsOnDate?: Resolver<Maybe<ResolversTypes['PlayerStatsConnection']>, ParentType, ContextType, RequireFields<QueryPlayerStatsOnDateArgs, 'gameDate' | 'seasonId'>>;
  playersBySeason?: Resolver<Maybe<ResolversTypes['PlayerConnection']>, ParentType, ContextType, RequireFields<QueryPlayersBySeasonArgs, 'seasonId'>>;
  playersHistoryByLeague?: Resolver<Maybe<ResolversTypes['PlayerHistoryConnection']>, ParentType, ContextType, RequireFields<QueryPlayersHistoryByLeagueArgs, 'leagueId'>>;
  season?: Resolver<Maybe<ResolversTypes['Season']>, ParentType, ContextType, RequireFields<QuerySeasonArgs, 'seasonId'>>;
  spans?: Resolver<Maybe<ResolversTypes['SpanConnection']>, ParentType, ContextType, RequireFields<QuerySpansArgs, 'leagueId'>>;
  teamsBySeason?: Resolver<Maybe<ResolversTypes['TeamConnection']>, ParentType, ContextType, RequireFields<QueryTeamsBySeasonArgs, 'seasonId'>>;
  user?: Resolver<Maybe<ResolversTypes['User']>, ParentType, ContextType>;
}>;

export type ScoringRuleResolvers<ContextType = any, ParentType extends ResolversParentTypes['ScoringRule'] = ResolversParentTypes['ScoringRule']> = ResolversObject<{
  positionType?: Resolver<Maybe<ResolversTypes['PositionType']>, ParentType, ContextType>;
  positionTypeId?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  scoringType?: Resolver<Maybe<ResolversTypes['ScoringType']>, ParentType, ContextType>;
  scoringTypeId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  scoringWeight?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
}>;

export type ScoringTypeResolvers<ContextType = any, ParentType extends ResolversParentTypes['ScoringType'] = ResolversParentTypes['ScoringType']> = ResolversObject<{
  id?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  shortName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type SeasonResolvers<ContextType = any, ParentType extends ResolversParentTypes['Season'] = ResolversParentTypes['Season']> = ResolversObject<{
  externalId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  externalPlayerUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  externalPlayerUrl2?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  fullName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  isPlayoffs?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  sport?: Resolver<Maybe<ResolversTypes['Sport']>, ParentType, ContextType>;
  sportId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  startRound?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
}>;

export type SpanResolvers<ContextType = any, ParentType extends ResolversParentTypes['Span'] = ResolversParentTypes['Span']> = ResolversObject<{
  description?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  endDate?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  leagueId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  seasonId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  startDate?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type SpanConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['SpanConnection'] = ResolversParentTypes['SpanConnection']> = ResolversObject<{
  items?: Resolver<Array<Maybe<ResolversTypes['Span']>>, ParentType, ContextType>;
  nextToken?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type SportResolvers<ContextType = any, ParentType extends ResolversParentTypes['Sport'] = ResolversParentTypes['Sport']> = ResolversObject<{
  id?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  positionTypes?: Resolver<Maybe<Array<Maybe<ResolversTypes['PositionType']>>>, ParentType, ContextType>;
  scoringTypes?: Resolver<Maybe<Array<Maybe<ResolversTypes['ScoringType']>>>, ParentType, ContextType>;
}>;

export type SubscriptionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Subscription'] = ResolversParentTypes['Subscription']> = ResolversObject<{
  fantasyTeamScoreUpdated?: SubscriptionResolver<Maybe<ResolversTypes['FantasyTeam']>, "fantasyTeamScoreUpdated", ParentType, ContextType, RequireFields<SubscriptionFantasyTeamScoreUpdatedArgs, 'fantasyTeamId' | 'leagueId'>>;
  playerCalculatedScoreUpdated?: SubscriptionResolver<Maybe<ResolversTypes['PlayerCalculatedScoreUpdate']>, "playerCalculatedScoreUpdated", ParentType, ContextType, RequireFields<SubscriptionPlayerCalculatedScoreUpdatedArgs, 'leagueId' | 'playerId'>>;
}>;

export type TeamResolvers<ContextType = any, ParentType extends ResolversParentTypes['Team'] = ResolversParentTypes['Team']> = ResolversObject<{
  externalId?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  externalId2?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  fullName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  gameState?: Resolver<Maybe<ResolversTypes['GameState']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  locationName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  seasonId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  shortName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type TeamConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['TeamConnection'] = ResolversParentTypes['TeamConnection']> = ResolversObject<{
  items?: Resolver<Array<Maybe<ResolversTypes['Team']>>, ParentType, ContextType>;
  nextToken?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type UserResolvers<ContextType = any, ParentType extends ResolversParentTypes['User'] = ResolversParentTypes['User']> = ResolversObject<{
  email?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  notificationTokens?: Resolver<Array<Maybe<ResolversTypes['NotificationToken']>>, ParentType, ContextType>;
  receiveEmails?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  receiveNegativeNotifications?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  receiveNotifications?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
}>;

export type UserInfoResolvers<ContextType = any, ParentType extends ResolversParentTypes['UserInfo'] = ResolversParentTypes['UserInfo']> = ResolversObject<{
  id?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type Resolvers<ContextType = any> = ResolversObject<{
  AWSDateTime?: GraphQLScalarType;
  AWSJSON?: GraphQLScalarType;
  FantasyLeaguePlayer?: FantasyLeaguePlayerResolvers<ContextType>;
  FantasyLeaguePlayerConnection?: FantasyLeaguePlayerConnectionResolvers<ContextType>;
  FantasyTeam?: FantasyTeamResolvers<ContextType>;
  FantasyTeamConnection?: FantasyTeamConnectionResolvers<ContextType>;
  FantasyTeamInfo?: FantasyTeamInfoResolvers<ContextType>;
  FantasyTeamInfoConnection?: FantasyTeamInfoConnectionResolvers<ContextType>;
  FantasyTeamPlayer?: FantasyTeamPlayerResolvers<ContextType>;
  HScore?: HScoreResolvers<ContextType>;
  HScoreItem?: HScoreItemResolvers<ContextType>;
  League?: LeagueResolvers<ContextType>;
  LeagueInfo?: LeagueInfoResolvers<ContextType>;
  Mutation?: MutationResolvers<ContextType>;
  NotificationToken?: NotificationTokenResolvers<ContextType>;
  NumberPerPosition?: NumberPerPositionResolvers<ContextType>;
  Player?: PlayerResolvers<ContextType>;
  PlayerCalculatedScore?: PlayerCalculatedScoreResolvers<ContextType>;
  PlayerCalculatedScoreItem?: PlayerCalculatedScoreItemResolvers<ContextType>;
  PlayerCalculatedScoreUpdate?: PlayerCalculatedScoreUpdateResolvers<ContextType>;
  PlayerConnection?: PlayerConnectionResolvers<ContextType>;
  PlayerHistory?: PlayerHistoryResolvers<ContextType>;
  PlayerHistoryConnection?: PlayerHistoryConnectionResolvers<ContextType>;
  PlayerScore?: PlayerScoreResolvers<ContextType>;
  PlayerStatsConnection?: PlayerStatsConnectionResolvers<ContextType>;
  PlayerStatsOnDate?: PlayerStatsOnDateResolvers<ContextType>;
  PositionType?: PositionTypeResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  ScoringRule?: ScoringRuleResolvers<ContextType>;
  ScoringType?: ScoringTypeResolvers<ContextType>;
  Season?: SeasonResolvers<ContextType>;
  Span?: SpanResolvers<ContextType>;
  SpanConnection?: SpanConnectionResolvers<ContextType>;
  Sport?: SportResolvers<ContextType>;
  Subscription?: SubscriptionResolvers<ContextType>;
  Team?: TeamResolvers<ContextType>;
  TeamConnection?: TeamConnectionResolvers<ContextType>;
  User?: UserResolvers<ContextType>;
  UserInfo?: UserInfoResolvers<ContextType>;
}>;

