import { getSdk, type Requester } from './sdk';

interface TraceExt {
  requestId: string;
}

export async function run(requester: Requester<{ timeoutMs?: number }, TraceExt>) {
  const sdk = getSdk(requester);
  const viewerRes = await sdk.GetViewer(undefined, { timeoutMs: 1000 });
  const userRes = await sdk.FindUser({ id: 'u1' });
  const delRes = await sdk.Deactivate({ id: 'u1' });
  return {
    trace: viewerRes.extensions?.requestId,
    email: userRes.data?.user?.email,
    ok: delRes.data?.deactivateUser,
  };
}
