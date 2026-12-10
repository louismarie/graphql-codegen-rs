import { getSdk, type Requester } from './billing/__generated__/get-invoice.sdk';

export async function fetchInvoice(requester: Requester<{ traceId: string }>) {
  const sdk = getSdk(requester);
  return sdk.GetInvoice({ id: 'inv_1' }, { traceId: 'tr_9' });
}
