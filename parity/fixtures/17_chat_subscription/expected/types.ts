export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type ChatUser = {
  __typename: 'ChatUser';
  handle: Scalars['String']['output'];
  id: Scalars['ID']['output'];
};

export type Message = {
  __typename: 'Message';
  body: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  sender: ChatUser;
};

export type Mutation = {
  __typename: 'Mutation';
  postMessage: Message;
};


export type MutationPostMessageArgs = {
  body: Scalars['String']['input'];
  roomId: Scalars['ID']['input'];
};

export type Query = {
  __typename: 'Query';
  messages: Array<Message>;
};


export type QueryMessagesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  roomId: Scalars['ID']['input'];
};

export type Subscription = {
  __typename: 'Subscription';
  messagePosted: Message;
};


export type SubscriptionMessagePostedArgs = {
  roomId: Scalars['ID']['input'];
};
