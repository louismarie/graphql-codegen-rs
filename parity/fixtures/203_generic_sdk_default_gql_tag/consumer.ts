import { getSdk, type Requester, type Sdk } from './sdk';

export async function run(requester: Requester<{ token?: string }>) {
  const sdk: Sdk = getSdk(requester);
  const p = await sdk.GetPost({ id: 'p1' }, { token: 'abc' });
  const list = await sdk.ListPosts();
  const created = await sdk.CreatePost({ input: { title: 'Hi', body: 'World' } });
  return { p, list, created };
}
